import { useMemo } from 'react'
import images from '~/assets'
import { useLanguage } from '~/contexts/LanguageContext'
import { t } from '~/utils/translations'

export const useAdvantages = () => {
  const { language } = useLanguage()

  const listAdvantages = useMemo(
    () => [
      { id: 1, icon: images.icon.HD, title: t('adv1', language) },
      { id: 2, icon: images.icon.motion, title: t('adv2', language) },
      { id: 3, icon: images.icon.weather, title: t('adv3', language) },
      { id: 4, icon: images.icon.real_time, title: t('adv4', language) },
      { id: 5, icon: images.icon.ai, title: t('adv5', language) },
      { id: 6, icon: images.icon.remote, title: t('adv6', language) }
    ],
    [language]
  )

  return listAdvantages
}
