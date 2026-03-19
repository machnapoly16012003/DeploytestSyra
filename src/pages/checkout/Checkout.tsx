import { yupResolver } from '@hookform/resolvers/yup'
import classNames from 'classnames'
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { useLocation, useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import QrPayment from '~/pages/checkout/QrPayment'
import { QueryConfig } from '~/@types/common'
import toast from 'react-hot-toast'
import { IProduct, PaymentForm, ShippingForm } from '~/@types/models'
import images from '~/assets'
import { listSubscriptions } from '~/assets/mock/subscription'
import { ProductCheckout, SupscriptionCheckout } from '~/components/feature/itemCheckout'
import { AnimationPage } from '~/components/shared/animation'
import { ArrowLeftIcon, CopyIcon } from '~/components/shared/icon'
import useDialog from '~/hooks/useDialog'
import useQueryConfig from '~/hooks/useQueryConfig'
import useValidationForm from '~/hooks/useValidationForm'
import { useAppSelector } from '~/redux/configStore'
import { OtpDialog, PaymentFrom, ShippingInfoFrom } from '~/section/checkout'
import { IPaymentFromRef } from '~/section/checkout/PaymentFrom'
import { IShippingInfoFromRef } from '~/section/checkout/ShippingInfoFrom'
import { formatLocaleString } from '~/utils/format'
import { useLanguage } from '~/contexts/LanguageContext'
import { t } from '~/utils/translations'
import { PATH_PUBLIC_APP } from '~/constants/paths'

const Checkout = memo(() => {
  const shippingRef = useRef<IShippingInfoFromRef>(null)
  const paymnetRef = useRef<IPaymentFromRef>(null)

  const { id: productId } = useParams()
  const { pathname } = useLocation()
  const { language } = useLanguage()
  const { listProducts } = useAppSelector((s) => s.product)
  const navigate = useNavigate()
  const queryConfig: QueryConfig = useQueryConfig()

  const { isOpen, setIsOpen, handleOpen } = useDialog()
  const { shippingFrom, paymentFrom } = useValidationForm()

  const shippingForm = useForm<ShippingForm>({
    resolver: yupResolver(shippingFrom),
    mode: 'onBlur'
  })

  const paymentForm = useForm<PaymentForm>({
    defaultValues: { paymentMethod: 'credit-card' },
    resolver: yupResolver(paymentFrom),
    mode: 'onBlur'
  })

  const { handleSubmit: handleSubmitShipping } = shippingForm

  const { watch, handleSubmit } = paymentForm
  const [customerInfo, setCustomerInfo] = useState<ShippingForm | null>(null)
  const [step, setStep] = useState<number>(1)
  const [refCode, setRefCode] = useState<string>('')
  const [errMessage, setErrMessage] = useState<string>('')
  const [showTooltip, setShowTootip] = useState<boolean>(false)

  const paymentMethod = watch('paymentMethod')

  useEffect(() => window.scrollTo(0, 0), [pathname])

  useEffect(() => {
    setShowTootip(true)
    setTimeout(() => {
      setShowTootip(false)
    }, 5000)
  }, [])

  const listProductCheckouts = useMemo(
    () =>
      listProducts
        .filter((p) => p.product.id === productId)
        .map((p) => ({ ...p, quantityInCart: Number(queryConfig.productQuantity) })),
    [productId, listProducts]
  )

  const listSubCheckouts = useMemo(
    () => listSubscriptions.filter((s) => s.id === Number(queryConfig.subscription)),
    [productId, listProducts]
  )

  // const handleShippingFrom = useCallback(
  //   async (values: ShippingForm) => {
  //     if (!shippingRef.current?.accepted) {
  //       return setErrMessage('Please tick to accept the terms!')
  //     }

  //     if (!listProductCheckouts.length) return

  //     setErrMessage('')

  //     const product = listProductCheckouts[0]

  //     const productName = product.product.params.name
  //     const productImage = product.product.params.images[0]
  //     const productPrice = Number(product.variants?.[0]?.priceOptions.price) / 10 ** 6

  //     const quantity = Number(product.quantityInCart)

  //     const totalPrice = productPrice * quantity

  //     const selectedColor = listSubCheckouts.length > 0 ? listSubCheckouts[0].title : 'N/A'

  //     try {
  //       // 📩 EMAIL 1: gửi cho ADMIN
  //       await emailjs.send(
  //         'service_hmp7u68',
  //         'template_9ac8vih',
  //         {
  //           to_email: 'nq1821.machnapoly@gmail.com',

  //           firstName: values.firstName,
  //           lastName: values.lastName,
  //           email: values.email,
  //           city: values.city,
  //           address: values.addressDetail,
  //           country: values.country,
  //           stateorProvince: values.stateOrProvince,
  //           phone: values.phone,

  //           productName: productName,
  //           productImage: productImage,
  //           productPrice: productPrice,
  //           productQuantity: quantity,
  //           totalPrice: totalPrice,
  //           selectedColor: selectedColor
  //         },
  //         '18zJmojO5XGNUUesf'
  //       )

  //       // 📩 EMAIL 2: gửi cho KHÁCH HÀNG
  //       await emailjs.send(
  //         'service_hmp7u68',
  //         'template_9qaqx97',
  //         {
  //           email: values.email, // email khách

  //           firstName: values.firstName,
  //           lastName: values.lastName,
  //           city: values.city,
  //           address: values.addressDetail,
  //           country: values.country,
  //           stateorProvince: values.stateOrProvince,
  //           phone: values.phone,

  //           productName: productName,
  //           productImage: productImage,
  //           productPrice: productPrice,
  //           productQuantity: quantity,
  //           totalPrice: totalPrice,
  //           selectedColor: selectedColor
  //         },
  //         '18zJmojO5XGNUUesf'
  //       )

  //       toast.success('Order sent successfully!', {
  //         style: {
  //           background: '#111',
  //           color: '#fff',
  //           borderRadius: '12px'
  //         }
  //       })

  //       navigate(PATH_PUBLIC_APP.checkout.orderSuccess)
  //     } catch (error) {
  //       console.error(error)

  //       toast.error('Failed to send order ❌')
  //     }
  //   },
  //   [listProductCheckouts, listSubCheckouts, navigate]
  // )
  const handleShippingFrom = useCallback(
    async (values: ShippingForm) => {
      if (!shippingRef.current?.accepted) {
        return setErrMessage('Please tick to accept the terms!')
      }

      if (!listProductCheckouts.length) return

      setErrMessage('')

      // lưu thông tin khách
      setCustomerInfo(values)

      // chuyển sang bước thanh toán QR
      setStep(2)
    },
    [listProductCheckouts]
  )

  const handlePaymentFrom = useCallback(
    (values: PaymentForm) => {
      if (!paymnetRef.current?.autoPayment) return setErrMessage('Please tick to auto payment subscriptions!')
      setErrMessage('')
      console.log('PaymentForm', values)
      handleOpen()
    },
    [paymnetRef.current?.autoPayment]
  )

  const handleBack = useCallback(() => {
    if (step === 1) {
      window.history.back()
    } else {
      setStep(1)
    }
  }, [step])

  return (
    <>
      <div className='flex items-start xs:flex-col md:flex-col xl:flex-row xl:gap-[86px]'>
        <section
          className={`flex h-full w-full flex-1 flex-col py-20 xs:p-4 xs:pt-20 md:p-10 md:pt-24 lg:pt-[116px] xl:min-h-[100vh] xl:pl-[100px] xl:pr-0 xl:pt-[116px]`}
        >
          <h6 className={`text-[32px]/[48px] font-bold capitalize`}>{t('complete', language)}</h6>

          <div className='space-y-2 rounded-xl bg-[#F8F8F9] xs:mt-2 xs:p-2 md:mt-4 md:px-3 md:py-[10px]'>
            <div className='relative flex w-full items-center gap-5 rounded-[8px] bg-[#EAEAEA] xs:h-[52px] xs:px-3 sm:h-[60px] md:px-5'>
              <input
                disabled
                placeholder={t('promoCode', language)}
                value={refCode}
                onChange={(e) => {
                  const value = e.target.value
                  setRefCode(value)
                }}
                className='h-full w-full appearance-none bg-transparent'
              />
              <button
                onClick={async () => {
                  const string = await navigator.clipboard.readText()
                  setRefCode(string)
                }}
              >
                <CopyIcon color='#1E1B39' className='opacity-[.68]' />
              </button>
            </div>
            <div className='flex items-center gap-2'>
              {/* <img src={images.icon.lock} alt='lock-icon' /> */}
              {/* <p className='text-[#818EA1] xs:text-[12px]/[18px] md:text-[14px]/[21px]'>
                This feature will be available soon.
              </p> */}
            </div>
          </div>

          <div className='flex-1'>
            <AnimationPage isVisble={step === 1} className={step === 1 ? 'flex' : 'hidden'} homePage={true}>
              <FormProvider {...shippingForm}>
                <ShippingInfoFrom ref={shippingRef} errMessage={errMessage} setErrMessage={setErrMessage} />
              </FormProvider>
            </AnimationPage>
            <AnimationPage isVisble={step === 2} className={step === 2 ? 'flex' : 'hidden'}>
              <QrPayment
                totalPrice={
                  listProductCheckouts.reduce((total: number, currentProduct: IProduct) => {
                    return (
                      total +
                      Number(currentProduct.variants?.[0]?.priceOptions.price) * Number(currentProduct.quantityInCart)
                    )
                  }, 0) /
                  10 ** 6
                }
                onConfirm={() => navigate(PATH_PUBLIC_APP.checkout.orderSuccess)}
              />
            </AnimationPage>
          </div>

          <button
            onClick={handleBack}
            className={classNames('mt-5 w-fit items-center gap-4 xs:hidden sm:hidden md:hidden lg:hidden xl:flex')}
          >
            <ArrowLeftIcon color='#818EA170' />
            <p className='text-[16px]/[16px] text-[#818EA1]'>{t('backProduct', language)}</p>
          </button>
        </section>

        {/* list item checkout */}
        <section className='top-0 flex-col bg-[#FCFDFF] pt-[120px] xs:flex xs:w-full xs:gap-8 xs:px-6 xs:py-8 sm:flex md:flex md:h-fit md:w-full md:min-w-[625px] md:gap-5 md:px-10 md:py-10 lg:flex lg:h-fit lg:w-full xl:sticky xl:order-2 xl:min-h-[100vh] xl:w-fit xl:gap-[22px] xl:px-10 xl:py-10 xl:pt-[125px]'>
          <h6 className='text-[20px]/[30px] font-bold capitalize'>{t('preview', language)}</h6>
          <div className='mb-[30px] flex flex-1 flex-col xs:gap-6 md:gap-5 xl:gap-6'>
            <div className='space-y-2'>
              <p className='text-[14px]/[21px] text-[#818EA1]'>{t('product', language)}</p>
              {listProductCheckouts.map((product, index) => (
                <ProductCheckout key={`${product.product.id}-${index}`} product={product} />
              ))}
            </div>
            <div className='space-y-2'>
              <p className='text-[14px]/[21px] text-[#818EA1]'>{t('color', language)}</p>
              {listSubCheckouts.map((sub, index) => (
                <SupscriptionCheckout key={`${sub.id}-${index}`} subscription={sub} />
              ))}
            </div>
          </div>
          <div className='flex flex-col gap-3'>
            <div className='flex w-full items-center justify-between'>
              <div className='flex items-center gap-2'>
                <p
                  className={`text-[#818EA1] xs:text-[16px]/[24px] md:text-[16px]/[24px] xl:text-[16px]/[24px] 3xl:text-[16px]/[24px]`}
                >
                  {t('shipping', language)}
                </p>
                <div className='group relative flex'>
                  <img src={images.icon.alert_circle} alt='info' />
                  <span
                    className={classNames(
                      showTooltip ? 'opacity-100' : 'opacity-0',
                      'absolute left-[150%] top-1/2 w-[189px] -translate-y-1/2 rounded-2xl bg-white p-4 text-[14px]/[24px] text-black shadow-s-29 transition-opacity group-hover:opacity-100'
                    )}
                  >
                    {t('tinhtien', language)}
                  </span>
                </div>
              </div>
              <p className='font-semibold xs:text-[16px]/[24px] md:text-[16px]/[24px]'>${formatLocaleString(0)}.00</p>
            </div>

            <div className='flex w-full items-center justify-between'>
              <p
                className={`text-[#818EA1] xs:text-[16px]/[24px] md:text-[16px]/[24px] xl:text-[16px]/[24px] 3xl:text-[16px]/[24px]`}
              >
                {t('discount', language)}
              </p>
              <p className='font-semibold xs:text-[16px]/[24px] md:text-[16px]/[24px]'>${formatLocaleString(0)}.00</p>
            </div>

            <div className='flex items-center justify-between'>
              <p className='text-[18px]/[27px] font-medium'>{t('total', language)}</p>
              <p className='text-[18px]/[27px] font-bold'>
                $
                {listProductCheckouts.length > 0
                  ? formatLocaleString(
                      listProductCheckouts.reduce((total: number, currentProduct: IProduct) => {
                        return (
                          total +
                          Number(currentProduct.variants?.[0]?.priceOptions.price) *
                            Number(currentProduct.quantityInCart)
                        )
                      }, 0) /
                        10 ** 6
                    )
                  : formatLocaleString(0)}
                .00
              </p>
            </div>

            {step === 1 ? (
              <div className='mt-4 flex items-center gap-2'>
                <button
                  onClick={() => window.history?.back()}
                  className='flex min-w-20 items-center justify-center rounded-[8px] bg-blackDark/[.24] shadow-s-24 xs:h-[52px] md:h-[56px] xl:hidden'
                >
                  <ArrowLeftIcon color='white' />
                </button>
                <button
                  onClick={handleSubmitShipping(handleShippingFrom)}
                  className={classNames(
                    'bg-gradient-to-r from-[#7BC0B0] to-[#5FA0AA] hover:scale-[102%] hover:brightness-110',
                    'flex w-full items-center justify-center gap-4 rounded-[8px] transition duration-200 ease-in-out xs:p-[16px] md:p-[18px]'
                  )}
                >
                  <p className='font-semibold text-white xs:text-[18px]/[20px] md:text-[20px]/[20px] xl:text-[20px]/[20px]'>
                    {t('confirm', language)}
                  </p>
                </button>
              </div>
            ) : (
              <div className='mt-4 flex items-center gap-2'>
                <button
                  onClick={() => setStep(1)}
                  className='flex min-w-20 items-center justify-center rounded-[8px] bg-blackDark/[.24] shadow-s-24 xs:h-[52px] md:h-[56px] xl:hidden'
                >
                  <ArrowLeftIcon color='white' />
                </button>
                {paymentMethod === 'credit-card' && (
                  <button
                    onClick={handleSubmit(handlePaymentFrom)}
                    className={classNames(
                      // !formState.isValid ? 'bg-black/[.2]' : 'bg-[#8FCAC7;] hover:bg-[#050c5a] hover:scale-[102%]',
                      'bg-[#8FCAC7;] hover:scale-[102%] hover:bg-[#050c5a]',
                      'flex w-full items-center justify-center gap-4 rounded-[8px] transition duration-200 ease-in-out xs:p-[16px] md:p-[18px]'
                    )}
                  >
                    <p className='font-semibold text-white xs:text-[18px]/[20px] md:text-[20px]/[20px] xl:text-[20px]/[20px]'>
                      {t('continue', language)}
                    </p>
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </div>

      <OtpDialog productId={productId as string} open={isOpen} setOpen={setIsOpen} />
    </>
  )
})

export default Checkout
