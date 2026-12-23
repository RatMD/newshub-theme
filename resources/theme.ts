import './styles/theme.scss';

import './vendors/bootstrap';
import './vendors/bootstrap-lightbox';
import './vendors/embla';

import './components/archive-picker';
import invokeAnchors from './components/anchors';
import invokeBootstrap from './components/bootstrap';
import invokeColorPicker from './components/color-picker';
import invokeDoubleClick from './components/double-click';
import invokeEmbla from './components/embla';
import invokeLightbox from './components/lightbox';
import invokeNavbar from './components/navbar';
import invokeScrollToTop from './components/to-top';

invokeAnchors();
invokeBootstrap();
invokeColorPicker();
invokeDoubleClick();
invokeEmbla();
invokeLightbox();
invokeNavbar();
invokeScrollToTop();
