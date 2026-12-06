import{_ as s,o as n,c as e,a2 as p}from"./chunks/framework.CyLrWtQI.js";const u=JSON.parse('{"title":"docker安装elasticsearch和kibana","description":"","frontmatter":{"title":"docker安装elasticsearch和kibana","meta":[{"name":"description","content":"docker安装elasticsearch和kibana"},{"name":"keywords","content":"kibana,elasticsearch"}],"created":"2019/12/04","updated":"2019/12/10","tags":["elasticsearch","devops"]},"headers":[],"relativePath":"devops/20191209.md","filePath":"devops/20191209.md","lastUpdated":1796487493000}'),l={name:"devops/20191209.md"};function i(c,a,t,o,r,d){return n(),e("div",null,[...a[0]||(a[0]=[p(`<h2 id="docker安装elasticsearch和kibana" tabindex="-1">docker安装elasticsearch和kibana <a class="header-anchor" href="#docker安装elasticsearch和kibana" aria-label="Permalink to &quot;docker安装elasticsearch和kibana&quot;">​</a></h2><p>主要介绍如何使用docker 安装elasticsearch 和elasticsearch ，使用的都是7.5的版本。</p><h2 id="_1-安装docker" tabindex="-1">1. 安装docker <a class="header-anchor" href="#_1-安装docker" aria-label="Permalink to &quot;1.  安装docker&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>curl -fsSL https://get.docker.com | bash -s docker --mirror Aliyun</span></span></code></pre></div><h2 id="_2-拉取es镜像" tabindex="-1">2. 拉取es镜像 <a class="header-anchor" href="#_2-拉取es镜像" aria-label="Permalink to &quot;2. 拉取es镜像&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>docker pull docker.elastic.co/elasticsearch/elasticsearch:7.5.0</span></span></code></pre></div><h2 id="_3-单节点运行es" tabindex="-1">3. 单节点运行es <a class="header-anchor" href="#_3-单节点运行es" aria-label="Permalink to &quot;3. 单节点运行es&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>docker run -d --restart=always -p 9200:9200 -p 9300:9300 -e &quot;discovery.type=single-node&quot; docker.elastic.co/elasticsearch/elasticsearch:7.5.0</span></span></code></pre></div><h2 id="_4-多节点运行es" tabindex="-1">4. 多节点运行es <a class="header-anchor" href="#_4-多节点运行es" aria-label="Permalink to &quot;4. 多节点运行es&quot;">​</a></h2><ul><li>创建一个docker-compose.yml 文件</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>version: &#39;2.2&#39;</span></span>
<span class="line"><span>services:</span></span>
<span class="line"><span>  es01:</span></span>
<span class="line"><span>    image: docker.elastic.co/elasticsearch/elasticsearch:7.5.0</span></span>
<span class="line"><span>    container_name: es01</span></span>
<span class="line"><span>    environment:</span></span>
<span class="line"><span>      - node.name=es01</span></span>
<span class="line"><span>      - cluster.name=es-docker-cluster</span></span>
<span class="line"><span>      - discovery.seed_hosts=es02,es03</span></span>
<span class="line"><span>      - cluster.initial_master_nodes=es01,es02,es03</span></span>
<span class="line"><span>      - bootstrap.memory_lock=true</span></span>
<span class="line"><span>      - &quot;ES_JAVA_OPTS=-Xms512m -Xmx512m&quot;</span></span>
<span class="line"><span>    ulimits:</span></span>
<span class="line"><span>      memlock:</span></span>
<span class="line"><span>        soft: -1</span></span>
<span class="line"><span>        hard: -1</span></span>
<span class="line"><span>    volumes:</span></span>
<span class="line"><span>      - data01:/usr/share/elasticsearch/data</span></span>
<span class="line"><span>    ports:</span></span>
<span class="line"><span>      - 9200:9200</span></span>
<span class="line"><span>    networks:</span></span>
<span class="line"><span>      - elastic</span></span>
<span class="line"><span>  es02:</span></span>
<span class="line"><span>    image: docker.elastic.co/elasticsearch/elasticsearch:7.5.0</span></span>
<span class="line"><span>    container_name: es02</span></span>
<span class="line"><span>    environment:</span></span>
<span class="line"><span>      - node.name=es02</span></span>
<span class="line"><span>      - cluster.name=es-docker-cluster</span></span>
<span class="line"><span>      - discovery.seed_hosts=es01,es03</span></span>
<span class="line"><span>      - cluster.initial_master_nodes=es01,es02,es03</span></span>
<span class="line"><span>      - bootstrap.memory_lock=true</span></span>
<span class="line"><span>      - &quot;ES_JAVA_OPTS=-Xms512m -Xmx512m&quot;</span></span>
<span class="line"><span>    ulimits:</span></span>
<span class="line"><span>      memlock:</span></span>
<span class="line"><span>        soft: -1</span></span>
<span class="line"><span>        hard: -1</span></span>
<span class="line"><span>    volumes:</span></span>
<span class="line"><span>      - data02:/usr/share/elasticsearch/data</span></span>
<span class="line"><span>    networks:</span></span>
<span class="line"><span>      - elastic</span></span>
<span class="line"><span>  es03:</span></span>
<span class="line"><span>    image: docker.elastic.co/elasticsearch/elasticsearch:7.5.0</span></span>
<span class="line"><span>    container_name: es03</span></span>
<span class="line"><span>    environment:</span></span>
<span class="line"><span>      - node.name=es03</span></span>
<span class="line"><span>      - cluster.name=es-docker-cluster</span></span>
<span class="line"><span>      - discovery.seed_hosts=es01,es02</span></span>
<span class="line"><span>      - cluster.initial_master_nodes=es01,es02,es03</span></span>
<span class="line"><span>      - bootstrap.memory_lock=true</span></span>
<span class="line"><span>      - &quot;ES_JAVA_OPTS=-Xms512m -Xmx512m&quot;</span></span>
<span class="line"><span>    ulimits:</span></span>
<span class="line"><span>      memlock:</span></span>
<span class="line"><span>        soft: -1</span></span>
<span class="line"><span>        hard: -1</span></span>
<span class="line"><span>    volumes:</span></span>
<span class="line"><span>      - data03:/usr/share/elasticsearch/data</span></span>
<span class="line"><span>    networks:</span></span>
<span class="line"><span>      - elastic</span></span>
<span class="line"><span></span></span>
<span class="line"><span>volumes:</span></span>
<span class="line"><span>  data01:</span></span>
<span class="line"><span>    driver: local</span></span>
<span class="line"><span>  data02:</span></span>
<span class="line"><span>    driver: local</span></span>
<span class="line"><span>  data03:</span></span>
<span class="line"><span>    driver: local</span></span>
<span class="line"><span></span></span>
<span class="line"><span>networks:</span></span>
<span class="line"><span>  elastic:</span></span>
<span class="line"><span>    driver: bridge</span></span></code></pre></div><ul><li>节点 es01 监听 localhost:9200， es02 和 es03 类似</li><li>数据卷 data01,data02,data03。可以持久化</li><li>启动：docker-compose up</li><li>停止：docker-compose down</li><li>停止并删除数据卷：docker-compose down -v</li><li>查看节点是否启动</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>curl -X GET &quot;localhost:9200/_cat/nodes?v&amp;pretty&quot;</span></span></code></pre></div><h2 id="_4-设置-vm-max-map-count" tabindex="-1">4. 设置 vm.max_map_count <a class="header-anchor" href="#_4-设置-vm-max-map-count" aria-label="Permalink to &quot;4. 设置 vm.max_map_count&quot;">​</a></h2><p>The vm.max_map_count kernel setting must be set to at least 262144 for production use.</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>grep vm.max_map_count /etc/sysctl.conf</span></span>
<span class="line"><span>vm.max_map_count=262144</span></span></code></pre></div><p>To apply the setting on a live system, run:</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>sysctl -w vm.max_map_count=262144</span></span></code></pre></div><h2 id="_5-安装kibana" tabindex="-1">5. 安装kibana <a class="header-anchor" href="#_5-安装kibana" aria-label="Permalink to &quot;5. 安装kibana&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>docker pull docker.elastic.co/kibana/kibana:7.5.0</span></span></code></pre></div><h2 id="_6-设置kibana" tabindex="-1">6. 设置kibana <a class="header-anchor" href="#_6-设置kibana" aria-label="Permalink to &quot;6. 设置kibana&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>docker run --link YOUR_ELASTICSEARCH_CONTAINER_NAME_OR_ID:elasticsearch -p 5601:5601 {docker-repo}:{version}</span></span>
<span class="line"><span>docker run -d --restart=always --link a72adb9bf49a:elasticsearch -p 5601:5601 docker.elastic.co/kibana/kibana:7.5.0</span></span></code></pre></div><h2 id="_7-拉取logstash镜像" tabindex="-1">7. 拉取logstash镜像 <a class="header-anchor" href="#_7-拉取logstash镜像" aria-label="Permalink to &quot;7. 拉取logstash镜像&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>docker pull docker.elastic.co/logstash/logstash:7.5.0</span></span></code></pre></div><h2 id="_7-安装elasticsearch-head插件监控管理" tabindex="-1">7. 安装elasticsearch head插件监控管理 <a class="header-anchor" href="#_7-安装elasticsearch-head插件监控管理" aria-label="Permalink to &quot;7. 安装elasticsearch head插件监控管理&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>docker pull mobz/elasticsearch-head:5</span></span>
<span class="line"><span>docker run -d -p 9100:9100 docker.io/mobz/elasticsearch-head:5</span></span></code></pre></div>`,26)])])}const m=s(l,[["render",i]]);export{u as __pageData,m as default};
