import { defineAsyncComponent } from 'vue';
import DefaultTheme from 'vitepress/theme-without-fonts';
import './style.css';
import Layout from './Layout.vue';
import AtlasCover from './components/AtlasCover.vue';
import AtlasSkillIndex from './components/AtlasSkillIndex.vue';
import AtlasHero from './components/AtlasHero.vue';
import AtlasLatest from './components/AtlasLatest.vue';
import AtlasSiteFacts from './components/AtlasSiteFacts.vue';
import AtlasTopicCards from './components/AtlasTopicCards.vue';
import AtlasCallout from './components/AtlasCallout.vue';
import AtlasSteps from './components/AtlasSteps.vue';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('AtlasCover', AtlasCover);
    app.component('AtlasSkillIndex', AtlasSkillIndex);
    app.component('AtlasHero', AtlasHero);
    app.component('AtlasLatest', AtlasLatest);
    app.component('AtlasSiteFacts', AtlasSiteFacts);
    app.component('AtlasSiteIndex', defineAsyncComponent(() => import('./components/AtlasSiteIndex.vue')));
    app.component('AtlasTopicCards', AtlasTopicCards);
    app.component('AtlasCallout', AtlasCallout);
    app.component('AtlasSteps', AtlasSteps);
  },
};
