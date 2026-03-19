import toast from 'react-hot-toast'
import { CopyIcon } from '~/components/shared/icon'
import { useLanguage } from '~/contexts/LanguageContext'
import { t } from '~/utils/translations'

interface Props {
  totalPrice: number
  onConfirm: () => void
}

const QrPayment = ({ totalPrice, onConfirm }: Props) => {
  const bankNumber = '1111222233334444'
  const bankName = 'Syra'
  const owner = 'SYRA COMPANY'
  const { language } = useLanguage()

  const handleCopy = (text: string) => {
    if (!text) return

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => toast.success('Copied!'))
        .catch(() => fallbackCopy(text))
    } else {
      fallbackCopy(text)
    }
  }

  const fallbackCopy = (text: string) => {
    const textarea = document.createElement('textarea')
    textarea.value = text
    document.body.appendChild(textarea)
    textarea.select()
    try {
      document.execCommand('copy')
      toast.success('Copied!')
    } catch {
      toast.error('Copy thất bại!')
    }
    document.body.removeChild(textarea)
  }

  return (
    <div className='flex w-full flex-col items-center gap-6 p-10'>
      <h2 className='text-[24px] font-bold'>Thanh toán chuyển khoản</h2>

      {/* QR CODE */}
      <img
        src={`https://img.vietqr.io/image/MB-${bankNumber}-compact.png`}
        alt='QR payment'
        className='shadow w-[260px] rounded-lg'
      />

      {/* BANK INFO */}
      <div className='flex flex-col gap-2 text-center text-[16px]'>
        <div className='flex items-center justify-center gap-2'>
          <span>
            <b>{t('beneficiaryBank', language)}</b> {bankName}
          </span>
        </div>

        <div className='flex items-center justify-center gap-2'>
          <span>
            <b>{t('bankNumber', language)}</b> {bankNumber || 'Chưa có số TK'}
          </span>
          <button
            type='button'
            onClick={() => handleCopy(bankNumber)}
            className='rounded p-1 transition hover:bg-gray-200'
          >
            <CopyIcon className='h-5 w-5 opacity-70' />
          </button>
        </div>

        <div>
          <b>{t('ownerBank', language)}:</b> {owner}
        </div>

        <div className='text-[18px] font-bold text-green-600'>
          {t('total', language)} ${totalPrice}
        </div>
      </div>

      {/* CONFIRM BUTTON */}
      <button onClick={onConfirm} className='rounded-sm bg-green-500 px-6 py-3 text-white transition hover:scale-105'>
        {t('successPayment', language)}
      </button>
    </div>
  )
}

export default QrPayment
