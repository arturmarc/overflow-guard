import { useEffect } from 'react'

import DevPage from './pages/DevPage'
import HtmlPage from './pages/HtmlPage'
import ArticlePage from './pages/ArticlePage'
import ReactPage from './pages/ReactPage'
import ReactPaddingDevPage from './pages/ReactPaddingDevPage'

const articleTitle = 'OverflowGuard — Build around content, not breakpoints'
const articlePath = '/responsive-toolbars-and-navbars-done-right'

function getRoute(pathname: string) {
  if (pathname.startsWith('/dev-react-padding')) {
    return {
      title: 'OverflowGuard React Padding Repro',
      page: <ReactPaddingDevPage />,
    }
  }

  if (pathname.startsWith('/dev')) {
    return {
      title: 'OverflowGuard',
      page: <DevPage />,
    }
  }

  if (pathname.startsWith('/html')) {
    return {
      title: 'OverflowGuard HTML',
      page: <HtmlPage />,
    }
  }

  if (pathname.startsWith('/article') || pathname.startsWith(articlePath)) {
    return {
      title: articleTitle,
      page: <ArticlePage />,
    }
  }

  return {
    title: 'OverflowGuard React',
    page: <ReactPage />,
  }
}

function App() {
  const route = getRoute(window.location.pathname)

  useEffect(() => {
    document.title = route.title
  }, [route.title])

  return route.page
}

export default App
