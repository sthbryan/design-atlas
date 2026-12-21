import { defineAsyncComponent } from 'vue';
import DefaultTheme from 'vitepress/theme-without-fonts';
import './style.css';
import Layout from './Layout.vue';
import AtlasHome from './components/AtlasHome.vue';
import AtlasPlate from './components/AtlasPlate.vue';
import AtlasTopicWall from './components/AtlasTopicWall.vue';
import AtlasHero from './components/AtlasHero.vue';
import AtlasSiteFacts from './components/AtlasSiteFacts.vue';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('AtlasHero', AtlasHero);
    app.component('AtlasHome', AtlasHome);
    app.component('AtlasPlate', AtlasPlate);
    app.component('AtlasTopicWall', AtlasTopicWall);
    app.component('AtlasSiteFacts', AtlasSiteFacts);
    app.component('AtlasSiteIndex', defineAsyncComponent(() => import('./components/AtlasSiteIndex.vue')));
  },
};
