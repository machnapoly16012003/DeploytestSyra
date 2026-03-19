import { useCallback, useMemo } from 'react'
import { Navigate, useRoutes } from 'react-router-dom'

import { PATH_PUBLIC_APP } from '~/constants/paths'
import { BaseLayout } from '~/layouts/baseLayout'
import { Career } from '~/pages/career'
import { Checkout, CheckoutComplete } from '~/pages/checkout'
import { OrderSuccess } from '~/pages/checkout'
import { Components } from '~/pages/components'
import { Document } from '~/pages/document'
import { Page404 } from '~/pages/error'
import { GettingStarted } from '~/pages/gettingStarted'
import { Home } from '~/pages/home'
import { ProductDetail, ProductSubscription } from '~/pages/product'
import { ProductsApplications } from '~/pages/productApplications'
// import { Analysis } from '~/pages/analysis'

function useRouteElements() {
  const removeSlash = useCallback((path: string) => (path.startsWith('/') ? path.slice(1) : path), [])

  const routes = useMemo(
    () => [
      {
        path: '',
        element: <BaseLayout />,
        children: [
          {
            index: true,
            element: <Navigate to={removeSlash(PATH_PUBLIC_APP.gettingStarted)} replace />
          },
          {
            path: removeSlash(PATH_PUBLIC_APP.home),
            element: <Home />
          },
          {
            path: removeSlash(PATH_PUBLIC_APP.document),
            element: <Document />
          },
          {
            path: removeSlash(PATH_PUBLIC_APP.components),
            element: <Components />
          },
          {
            path: removeSlash(PATH_PUBLIC_APP.gettingStarted),
            element: <GettingStarted />
          },
          {
            path: removeSlash(PATH_PUBLIC_APP.product.detail),
            element: <ProductDetail />
          },
          {
            path: removeSlash(PATH_PUBLIC_APP.product.subscription),
            element: <ProductSubscription />
          },
          {
            path: removeSlash(PATH_PUBLIC_APP.checkout.checkout),
            element: <Checkout />
          },
          {
            path: removeSlash(PATH_PUBLIC_APP.checkout.complete),
            element: <CheckoutComplete />
          },
          {
            path: removeSlash(PATH_PUBLIC_APP.checkout.orderSuccess),
            element: <OrderSuccess />
          },
          {
            path: removeSlash(PATH_PUBLIC_APP.career),
            element: <Career />
          },
          {
            path: removeSlash(PATH_PUBLIC_APP.productApplication),
            element: <ProductsApplications />
          }
        ]
      },
      {
        path: '*',
        element: <Page404 />
      }
    ],
    []
  )

  const routeElements = useRoutes(routes)

  return routeElements
}

export default useRouteElements
