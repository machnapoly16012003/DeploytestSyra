import { useNavigate } from 'react-router-dom'
import { PATH_PUBLIC_APP } from '~/constants/paths'
import { t } from '~/utils/translations'
import { useLanguage } from '~/contexts/LanguageContext'

const OrderSuccess = () => {
  const navigate = useNavigate()
  const { language } = useLanguage()

  return (
    <div className='flex min-h-screen items-center justify-center bg-[#FCFDFF] px-4'>
      <div className='shadow-xl max-w-[520px] rounded-2xl bg-white p-10 text-center'>
        {/* icon */}
        <div className='mb-6 flex justify-center'>
          <div className='flex h-20 w-20 items-center justify-center rounded-full bg-green-100'>
            <svg
              className='h-10 w-10 text-green-500'
              fill='none'
              stroke='currentColor'
              strokeWidth='3'
              viewBox='0 0 24 24'
            >
              <path strokeLinecap='round' strokeLinejoin='round' d='M5 13l4 4L19 7' />
            </svg>
          </div>
        </div>

        {/* title */}
        <h1 className='text-3xl font-bold text-[#1E1B39]'>{t('oderSuccess', language)}</h1>

        {/* description */}
        <p className='mt-3 text-[#818EA1]'>{t('textorder', language)} </p>

        {/* buttons */}
        <div className='mt-8 flex justify-center gap-4'>
          <button
            onClick={() => navigate(PATH_PUBLIC_APP.gettingStarted)}
            className='rounded-lg bg-black px-6 py-3 text-white hover:scale-[102%]'
          >
            {t('backHome', language)}
          </button>
        </div>
      </div>
    </div>
  )
}

export default OrderSuccess
