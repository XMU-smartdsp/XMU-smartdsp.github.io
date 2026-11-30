import { defineClientConfig } from "@vuepress/client";
import RecruitmentAnnouncement from "./components/RecruitmentAnnouncement.vue";

export default defineClientConfig({
  enhance({ app }) {
    app.component("RecruitmentAnnouncement", RecruitmentAnnouncement);
  },
});
