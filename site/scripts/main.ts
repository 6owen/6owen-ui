import { initCopyTooltips } from './clipboard'
import { initDetail } from './detail'
import { initHome } from './home'
import { initNavigation } from './navigation'
import { initSearch } from './search'
import '../styles/base.css'
import '../styles/home.css'
import '../styles/nav.css'
import '../styles/detail.css'

initNavigation()
initSearch()
initCopyTooltips()
const grid = document.getElementById('components')
if (grid) initHome(grid)
else initDetail()
