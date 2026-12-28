import './style.css';
import Layout from './Layout.vue';
import CopyFile from './components/CopyFile.vue';

export default {
  Layout,
  enhanceApp: ({ app }) => app.component('CopyFile', CopyFile),
};
