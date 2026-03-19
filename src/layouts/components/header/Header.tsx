import classNames from 'classnames'
import { memo, useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { RiInformation2Fill } from 'react-icons/ri'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import images from '~/assets'
import { Button } from '~/components/shared/button'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger
} from '~/components/shared/navigationMenu'
import { PATH_PUBLIC_APP } from '~/constants/paths'
import { useLanguage } from '~/contexts/LanguageContext'
import { t } from '~/utils/translations'

const listNavbars = [
  {
    id: 1,
    label: 'AI Voice Ordering Platform',
    pathname: PATH_PUBLIC_APP.gettingStarted
  }
  // {
  //   id: 1,
  //   label: 'Getting started',
  //   pathname: PATH_PUBLIC_APP.gettingStarted
  // },
  // {
  //   id: 1,
  //   label: 'Getting started',
  //   pathname: PATH_PUBLIC_APP.gettingStarted
  // }
]

interface HeaderProps {}

const Header: React.FunctionComponent<HeaderProps> = memo(() => {
  const navigate = useNavigate()
  const { language, toggleLanguage } = useLanguage()

  const windowRef = useRef(window)
  const scrollRef = useRef<HTMLDivElement>(null)

  const { pathname } = useLocation()

  const [scrolledTo100, setScrolledTo100] = useState<boolean>(false)
  // const [isMenuOpen, setMenuOpen] = useState(false)

  // const toggleMenu = useCallback(() => {
  //   setMenuOpen(!isMenuOpen)
  // }, [isMenuOpen])

  useEffect(() => {
    const handleScroll = () => {
      if (windowRef.current.scrollY >= 60 && !scrolledTo100) {
        setScrolledTo100(true)
      } else if (windowRef.current.scrollY < 60 && scrolledTo100) {
        setScrolledTo100(false)
      }
    }

    windowRef.current.addEventListener('scroll', handleScroll)
    return () => windowRef.current.removeEventListener('scroll', handleScroll)
  }, [scrolledTo100, windowRef])

  // const handleMouseDown = useCallback(
  //   (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
  //     if (scrollRef.current) {
  //       const startX = e.pageX
  //       const startScrollLeft = scrollRef.current.scrollLeft

  //       const onMouseMove = (e: MouseEvent) => {
  //         if (scrollRef.current) {
  //           const x = e.pageX - startX
  //           scrollRef.current.scrollLeft = startScrollLeft - x
  //         }
  //       }

  //       const onMouseUp = () => {
  //         window.removeEventListener('mousemove', onMouseMove)
  //         window.removeEventListener('mouseup', onMouseUp)
  //       }

  //       window.addEventListener('mousemove', onMouseMove)
  //       window.addEventListener('mouseup', onMouseUp)
  //     }
  //   },
  //   [scrollRef]
  // )

  return (
    <header
      ref={scrollRef}
      className={classNames(
        pathname === PATH_PUBLIC_APP.gettingStarted
          ? !scrolledTo100
            ? 'bg-transparent'
            : 'bg-white/[.6]'
          : 'bg-white/[.6]',
        `2xs:p-4 2xs:px-3 hidden-scroll fixed top-0 z-[500] flex max-h-[80px] w-full items-center justify-between overflow-auto shadow-s-26 backdrop-blur-xl transition-colors duration-300 ease-in-out xs:gap-3 xs:p-4 xs:px-3 sm:gap-4 sm:p-4 md:gap-5 xl:px-[100px] 3xl:px-[100px]`
      )}
    >
      <div className='flex items-center xs:gap-2 md:gap-4'>
        {/* <div className='flex items-center justify-between rounded-[50%] bg-gray-100 lg:hidden'>
          <button
            onClick={toggleMenu}
            className='relative rounded-[50%] bg-[#F8F8F9] text-2xl shadow-s-23 xs:p-[12px] md:p-[12px] xl:p-[16px]'
          >
            <FaBars className='relative z-10' />
          </button>
          {isMenuOpen && (
            <div className='shadow-lg absolute left-10 top-16 z-10 rounded-md bg-white p-8'>
              <ul className='space-y-2'>
                {listNavbars.map((nav) => (
                  <li
                    key={nav.id}
                    className={classNames(
                      pathname === nav.pathname && 'rp-text-linear',
                      'cursor-pointer hover:scale-[101%] hover:rp-text-linear'
                    )}
                    onClick={() => navigate(nav.pathname)}
                  >
                    {nav.label}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div> */}

        <Link to='/getting-started' className='min-w-[86px] flex-shrink-0'>
          <div className='flex items-center justify-center gap-[5px] rounded-full bg-[#F8F8F9] p-[7px] shadow-s-23 xs:pr-[7px] sm:pr-[11px]'>
            <p className='w-full text-nowrap text-center font-bold xs:text-[14px]/[18.9px] sm:text-[14px]/[18.9px] md:text-[18px]/[18.9px]'>
              Syra
            </p>
          </div>
        </Link>

        <div className=''>
          <NavigationMenu>
            <NavigationMenuList>
              {listNavbars.map((nav) => (
                <NavigationMenuItem key={nav.id}>
                  <NavigationMenuTrigger
                    onClick={() => {
                      navigate(nav.pathname)
                    }}
                    className={classNames(
                      pathname === nav.pathname && 'rp-text-black',
                      'hover:rp-text-black px-3 text-[16px] font-medium text-black hover:scale-[101%]'
                    )}
                  >
                    {nav.label}
                  </NavigationMenuTrigger>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      </div>

      <div className='flex items-center xs:gap-2 md:gap-4'>
        <button
          onClick={toggleLanguage}
          className='rounded-full bg-gradient-to-r from-[#7BC0B0] to-[#5FA0AA] px-3 py-2 font-medium text-white transition-all duration-300 hover:brightness-110 xs:text-[12px] sm:text-[14px]'
        >
          {language.toUpperCase()}
        </button>

        <Button
          onClick={() =>
            toast('Book a test Ride  is currently unavailable. Please try again later.', {
              icon: <RiInformation2Fill className='size-10 text-[#8FCAC7]' />
            })
          }
          className='h-[48px] w-[150px] bg-gradient-to-r from-[#7BC0B0] to-[#5FA0AA] hover:brightness-110'
          classNameText='text-[16px]/[16.8px] text-white'
        >
          {t('bookTestRide', language)}
        </Button>
      </div>
    </header>
  )
})

export default Header
