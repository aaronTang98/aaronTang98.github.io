import{_ as a,o as n,c as p,a2 as e}from"./chunks/framework.CyLrWtQI.js";const u=JSON.parse('{"title":"vuepress搭建博客","description":"","frontmatter":{"title":"vuepress搭建博客","meta":[{"name":"description","content":"vuepress搭建博客"},{"name":"keywords","content":"vuepress"}],"created":"2019/12/04","updated":"2019/12/04","tags":["vuepress","blog"]},"headers":[],"relativePath":"frontEnd/20190419.md","filePath":"frontEnd/20190419.md","lastUpdated":1796487493000}'),l={name:"frontEnd/20190419.md"};function i(t,s,c,r,o,d){return n(),p("div",null,[...s[0]||(s[0]=[e(`<h2 id="vuepress" tabindex="-1">vuepress <a class="header-anchor" href="#vuepress" aria-label="Permalink to &quot;vuepress&quot;">​</a></h2><p>VuePress 由两部分组成：一个以 Vue 驱动的主题系统的简约静态网站生成工具，和一个为编写技术文档而优化的默认主题。它是为了支持 Vue 子项目的文档需求而创建的。</p><p>由 VuePress 生成的每个页面，都具有相应的预渲染静态 HTML，它们能提供出色的加载性能，并且对 SEO 友好。然而，页面加载之后，Vue 就会将这些静态内容，接管为完整的单页面应用程序(SPA)。当用户在浏览站点时，可以按需加载其他页面。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span># 全局安装</span></span>
<span class="line"><span>npm install -g vuepress</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 创建一个 markdown 文件</span></span>
<span class="line"><span>echo &#39;# Hello VuePress&#39; &gt; README.md</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 开始编写文档</span></span>
<span class="line"><span>vuepress dev</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 构建</span></span>
<span class="line"><span>vuepress build</span></span></code></pre></div><p>参考<a href="http://caibaojian.com/vuepress/guide/" target="_blank" rel="noreferrer">VuePress中文网</a></p><h2 id="vuepress-theme-reco环境搭建" tabindex="-1">vuepress-theme-reco环境搭建 <a class="header-anchor" href="#vuepress-theme-reco环境搭建" aria-label="Permalink to &quot;vuepress-theme-reco环境搭建&quot;">​</a></h2><h2 id="npm" tabindex="-1">npm <a class="header-anchor" href="#npm" aria-label="Permalink to &quot;npm&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>## 初始化</span></span>
<span class="line"><span></span></span>
<span class="line"><span>npm install @vuepress-reco/theme-cli -g</span></span>
<span class="line"><span>theme-cli init my-blog</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 安装</span></span>
<span class="line"><span>cd my-blog</span></span>
<span class="line"><span>npm install</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 运行</span></span>
<span class="line"><span>npm run dev</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 编译</span></span>
<span class="line"><span>npm run build</span></span></code></pre></div><h2 id="yarn" tabindex="-1">yarn <a class="header-anchor" href="#yarn" aria-label="Permalink to &quot;yarn&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>## 初始化</span></span>
<span class="line"><span>yarn global add @vuepress-reco/theme-cli</span></span>
<span class="line"><span>theme-cli init my-blog</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 安装</span></span>
<span class="line"><span>cd my-blog</span></span>
<span class="line"><span>yarn install</span></span></code></pre></div><h2 id="写文章时添加分类和标签" tabindex="-1">写文章时添加分类和标签 <a class="header-anchor" href="#写文章时添加分类和标签" aria-label="Permalink to &quot;写文章时添加分类和标签&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>--- </span></span>
<span class="line"><span>title: 【vue】跨域解决方案之proxyTable  </span></span>
<span class="line"><span>date: 2017-12-28</span></span>
<span class="line"><span>categories: </span></span>
<span class="line"><span> - frontEnd</span></span>
<span class="line"><span>tags: </span></span>
<span class="line"><span> - vue</span></span>
<span class="line"><span>---</span></span></code></pre></div><p><code>请注意， categories 和 tags 要以数组的方式填写。</code></p><h2 id="添加博客配置" tabindex="-1">添加博客配置 <a class="header-anchor" href="#添加博客配置" aria-label="Permalink to &quot;添加博客配置&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>// .vuepress/config.js</span></span>
<span class="line"><span></span></span>
<span class="line"><span>module.exports = {</span></span>
<span class="line"><span>  theme: &#39;reco&#39;,</span></span>
<span class="line"><span>  themeConfig: {</span></span>
<span class="line"><span>     // 博客配置</span></span>
<span class="line"><span>    blogConfig: {</span></span>
<span class="line"><span>      category: {</span></span>
<span class="line"><span>        location: 2, // 在导航栏菜单中所占的位置，默认2</span></span>
<span class="line"><span>        text: &#39;Category&#39; // 默认文案 “分类”</span></span>
<span class="line"><span>      },</span></span>
<span class="line"><span>      tag: {</span></span>
<span class="line"><span>        location: 3, // 在导航栏菜单中所占的位置，默认3</span></span>
<span class="line"><span>        text: &#39;Tag&#39; // 默认文案 “标签”</span></span>
<span class="line"><span>      }</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>  }  </span></span>
<span class="line"><span>}</span></span></code></pre></div><h2 id="front-matter" tabindex="-1">Front Matter <a class="header-anchor" href="#front-matter" aria-label="Permalink to &quot;Front Matter&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>---</span></span>
<span class="line"><span>title: 烤鸭的做法</span></span>
<span class="line"><span>date: 2019-08-08</span></span>
<span class="line"><span>sidebar: &#39;auto&#39;</span></span>
<span class="line"><span>categories:</span></span>
<span class="line"><span> - 烹饪</span></span>
<span class="line"><span> - 爱好</span></span>
<span class="line"><span>tags:</span></span>
<span class="line"><span> - 烤</span></span>
<span class="line"><span> - 鸭子</span></span>
<span class="line"><span>keys:</span></span>
<span class="line"><span> - &#39;123456&#39; </span></span>
<span class="line"><span>publish: false</span></span>
<span class="line"><span>---</span></span></code></pre></div><ul><li>title description: 文章标题，放弃通过一级目录定义标题的方式，改在 Front Matter 中定义。</li><li>date description: 文章创建日期，格式 2019-08-08 或 2019-08-08 08:08:08。</li><li>sidebar description: 是否开启侧边栏。</li><li>categories description: 所属分类。</li><li>tags description: 所属标签。</li><li>keys description: 文章加密密码。</li><li>publish description: 文章是否发布。</li><li>sticky 1.1.2+ description: 文章置顶。 type: number sort type: 降序，可以按照 1, 2, 3, ... 来降低置顶文章的排列优先级</li></ul><p>参考<a href="https://vuepress-theme-reco.recoluan.com/" target="_blank" rel="noreferrer">vuepress-theme-reco</a></p>`,19)])])}const g=a(l,[["render",i]]);export{u as __pageData,g as default};
