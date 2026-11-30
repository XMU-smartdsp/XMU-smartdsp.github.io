<script setup lang="ts">
import { onMounted, ref } from "vue";

const isMounted = ref(false);

onMounted(() => {
  isMounted.value = true;
});
</script>

<template>
  <Teleport v-if="isMounted" to="body">
    <details class="recruitment-announcement" open>
      <summary class="recruitment-announcement__toggle">
        <span class="recruitment-announcement__dismiss">收起招聘公告</span>
        <span class="recruitment-announcement__reopen">科研助理招聘 · 点击查看</span>
      </summary>
      <section
        class="recruitment-banner"
        aria-labelledby="recruitment-banner-title"
      >
        <div class="recruitment-banner__content">
          <span class="recruitment-banner__eyebrow">JOIN OUR TEAM · 公开招聘</span>
          <h2 id="recruitment-banner-title">
            厦门大学智能数据分析与处理实验室招聘科研助理
          </h2>
          <p>
            现招聘科研助理 <strong>1 名</strong>，本科及以上学历，工作地点：厦门大学翔安校区。
          </p>
          <p class="recruitment-banner__deadline">报名截止：2026 年 12 月 11 日</p>
          <a class="recruitment-banner__button" href="/recruitment.html">
            查看招聘详情与报名方式 <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </details>
  </Teleport>
</template>
