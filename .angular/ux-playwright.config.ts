import config from '../playwright.config';
export default {
  ...config,
  testDir: '../tests/visual',
  outputDir: 'C:/Users/sachi/.codex/visualizations/2026/12/15/01a278d3-3808-7740-a8dd-1133eeec66f1/playwright',
  webServer: undefined,
  use: {...config.use,baseURL:'http://127.0.0.1:4367/'},
  timeout: 10000,
  workers: 2,
  projects: config.projects?.map(project=>({...project,use:{...project.use,channel:'chrome'}})),
};
