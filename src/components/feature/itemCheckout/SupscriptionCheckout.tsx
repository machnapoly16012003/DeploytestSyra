import { FC, memo } from 'react'
import { ISubscription } from '~/@types/models'
import images from '~/assets'
import { formatLocaleString } from '~/utils/format'

interface ISupscriptionCheckoutProps {
  subscription: ISubscription
}

const SupscriptionCheckout: FC<ISupscriptionCheckoutProps> = memo(({ subscription }) => {
  return (
    <div className='flex items-center xs:gap-[14px] md:gap-6'>
      <div className='border-[#D9C8FF] rp-img-item-checkout'>
        <img src={images.xe.xe1} alt={subscription.title} className='size-full object-contain object-center' />
      </div>

      <div className='rp-box-content-item-checkout'>
        <p className='rp-title-item-checkout'>{subscription.title} </p>
      </div>
    </div>
  )
})

export default SupscriptionCheckout
