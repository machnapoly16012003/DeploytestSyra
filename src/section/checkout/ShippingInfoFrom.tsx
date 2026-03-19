import { Dispatch, forwardRef, memo, SetStateAction, useImperativeHandle, useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { InputField, PhoneNumberField, SelectField, TextareaField } from '~/components/shared/form'
import useCountry from '~/hooks/useCountry'
import { useLanguage } from '~/contexts/LanguageContext'
import { t } from '~/utils/translations'

export interface IShippingInfoFromRef {
  accepted: boolean
  setAccepted: Dispatch<SetStateAction<boolean>>
}

interface IShippingInfoProps {
  errMessage: string
  setErrMessage: Dispatch<SetStateAction<string>>
}

const ShippingInfoFrom = memo(
  forwardRef<IShippingInfoFromRef, IShippingInfoProps>(({ errMessage, setErrMessage }, ref) => {
    const [accepted, setAccepted] = useState<boolean>(false)
    const { language } = useLanguage()
    const { watch } = useFormContext()

    const country = watch('country')
    const stateOrProvince = watch('stateOrProvince')

    const { countriesOptions, provincesOptions, listCity, citiesOptions } = useCountry({
      country,
      stateOrProvince
    })

    useImperativeHandle(ref, () => ({
      accepted,
      setAccepted
    }))

    return (
      <div className='mt-5'>
        <h3 className='text-[20px]/[30px] font-semibold'>{t('customerInfo', language)}</h3>

        <div className='mt-4 flex flex-col gap-2 xs:mb-[18px] md:mb-8'>
          <div className='flex w-full items-start xs:flex-col xs:gap-2 sm:flex-row sm:gap-5'>
            <InputField
              fullWidth
              required
              name={'firstName'}
              label={t('firstName', language)}
              placeholder={t('enterName', language)}
            />
            <InputField
              fullWidth
              required
              name={'lastName'}
              label={t('lastName', language)}
              placeholder={t('enterName1', language)}
            />
          </div>
          <div className='flex w-full items-start xs:flex-col xs:gap-2 sm:flex-row sm:gap-5'>
            <InputField fullWidth required name='email' label={t('email', language)} placeholder='example@gmail.com' />
            <div className='flex w-full items-center gap-2'>
              <SelectField
                fullWidth
                required
                options={countriesOptions}
                label={t('country', language)}
                name={'country'}
                placeholder={t('selectCountry', language)}
              />
              <div className='w-full xs:flex md:hidden'>
                <SelectField
                  fullWidth
                  required
                  options={provincesOptions}
                  name={'stateOrProvince'}
                  label='State/Province'
                  disabled={country === ''}
                  placeholder='Select'
                />
              </div>
            </div>
          </div>
          <div className='flex w-full items-start xs:gap-3 sm:gap-5'>
            <div className='w-full xs:hidden md:flex'>
              <SelectField
                fullWidth
                required
                options={provincesOptions}
                name={'stateOrProvince'}
                label={t('stateProvince', language)}
                disabled={country === ''}
                placeholder={t('selectCountry', language)}
              />
            </div>
            <div className='w-full xs:flex md:hidden'>
              <InputField fullWidth required name={'postalCode'} label='ZIP code' placeholder='Enter ZIP code' />
            </div>
            <SelectField
              fullWidth
              options={citiesOptions}
              name={'city'}
              label='City'
              placeholder={t('selectCountry', language)}
              disabled={country === '' || stateOrProvince === '' || listCity?.length === 0}
            />
          </div>
          <div className='flex w-full items-start xs:flex-row xs:gap-2 sm:flex-row sm:gap-5'>
            <div className='w-full xs:hidden md:flex'>
              <InputField
                fullWidth
                required
                name={'postalCode'}
                label={t('zipCode', language)}
                placeholder={t('enterCode', language)}
              />
            </div>
            <PhoneNumberField
              fullWidth
              required
              name={'phone'}
              label={t('phoneNumber', language)}
              placeholder={t('enterPhone', language)}
            />
          </div>
          <TextareaField
            fullWidth
            required
            name={'addressDetail'}
            label={t('deliAddress', language)}
            placeholder={t('enterAddress', language)}
          />
        </div>

        <div className='flex items-center gap-2'>
          <div className='relative h-5'>
            <input
              readOnly
              type='checkbox'
              checked={accepted}
              onClick={() => {
                setAccepted(!accepted)
                if (errMessage !== '') {
                  setErrMessage('')
                }
              }}
              className='checked:after:content-[" "] hover:shadow-avatar size-5 shrink-0 appearance-none rounded-[5px] border-[1px] border-solid border-[#0084FF] bg-[#0084FF]/[.08] transition-colors duration-200 ease-in-out checked:after:absolute checked:after:left-[7.5px] checked:after:top-[4.45px] checked:after:block checked:after:h-[10px] checked:after:w-[5.2px] checked:after:rotate-[45deg] checked:after:border-b-[2px] checked:after:border-r-[2px] checked:after:border-solid checked:after:border-[#0084FF] focus:outline-none'
            />
          </div>
          <p className='text-[14px]/[21px] font-medium xs:flex md:hidden'>Agree to Terms</p>
          <p className='text-[14px]/[21px] font-medium xs:hidden md:flex md:gap-1'>
            {t('agreeTerms', language)} <a className='text-[#0084FF] underline'>{t('depositPolicy', language)}</a>
          </p>
        </div>
        <p className='ml-[26px] mt-1 h-[18px] text-[14px] text-red-500'>{errMessage && errMessage}</p>
      </div>
    )
  })
)

export default ShippingInfoFrom
