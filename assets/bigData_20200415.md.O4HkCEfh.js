import{_ as n,o as s,c as e,a2 as p}from"./chunks/framework.CyLrWtQI.js";const t="/images/flink01.png",l="/images/flink02.png",i="/images/flink03.png",o="/images/flink04.png",c="/images/flink05.png",r="/images/flink06.png",h="/images/flink07.png",g="/images/flink08.png",_=JSON.parse('{"title":"安装Flink和运行简单应用","description":"","frontmatter":{"title":"安装Flink和运行简单应用","meta":[{"name":"description","content":"Flink"},{"name":"keywords","content":"Flink"}],"created":"2020/04/15","updated":"2020/04/15","tags":["Flink"]},"headers":[],"relativePath":"bigData/20200415.md","filePath":"bigData/20200415.md","lastUpdated":1796487493000}'),d={name:"bigData/20200415.md"};function m(u,a,k,b,f,v){return s(),e("div",null,[...a[0]||(a[0]=[p(`<h2 id="准备工作" tabindex="-1">准备工作 <a class="header-anchor" href="#准备工作" aria-label="Permalink to &quot;准备工作&quot;">​</a></h2><p>安装查看 Java 的版本号，推荐使用 Java 8。</p><h2 id="安装-flink" tabindex="-1">安装 Flink <a class="header-anchor" href="#安装-flink" aria-label="Permalink to &quot;安装 Flink&quot;">​</a></h2><ul><li>在 Mac OS X 上安装 Flink 是非常方便的。推荐通过 homebrew 来安装。</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>➜ ~ brew install apache-flink</span></span>
<span class="line"><span>==&gt; Downloading https://archive.apache.org/dist/flink/flink-1.9.1/flink-1.9.1-bi</span></span>
<span class="line"><span>######################################################################## 100.0%</span></span>
<span class="line"><span>🍺 /usr/local/Cellar/apache-flink/1.9.1: 166 files, 277MB, built in 1 minute 40 seconds</span></span></code></pre></div><ul><li>检查安装：</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>➜ ~ flink --version</span></span>
<span class="line"><span>Version: 1.9.1, Commit ID: 4d56de8</span></span></code></pre></div><h2 id="启动-flink" tabindex="-1">启动 flink <a class="header-anchor" href="#启动-flink" aria-label="Permalink to &quot;启动 flink&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>➜ ~ cd /usr/local/Cellar/apache-flink/1.9.1/libexec/bin</span></span>
<span class="line"><span>➜ bin ls</span></span>
<span class="line"><span>config.sh mesos-appmaster.sh start-zookeeper-quorum.sh</span></span>
<span class="line"><span>find-flink-home.sh mesos-taskmanager.sh stop-cluster.sh</span></span>
<span class="line"><span>flink pyflink-gateway-server.sh stop-zookeeper-quorum.sh</span></span>
<span class="line"><span>flink-console.sh pyflink-shell.sh taskmanager.sh</span></span>
<span class="line"><span>flink-daemon.sh sql-client.sh yarn-session.sh</span></span>
<span class="line"><span>historyserver.sh standalone-job.sh zookeeper.sh</span></span>
<span class="line"><span>jobmanager.sh start-cluster.sh</span></span>
<span class="line"><span>mesos-appmaster-job.sh start-scala-shell.sh</span></span>
<span class="line"><span>➜ bin ./start-cluster.sh</span></span>
<span class="line"><span>Starting cluster.</span></span>
<span class="line"><span>Starting standalonesession daemon on host 192.168.3.102.</span></span>
<span class="line"><span>Starting taskexecutor daemon on host 192.168.3.102.</span></span></code></pre></div><p>接着就可以进入 web 页面(<a href="http://localhost:8081/" target="_blank" rel="noreferrer">http://localhost:8081/</a>) 查看 <img src="`+t+`" alt="flink01"></p><h2 id="demo" tabindex="-1">demo <a class="header-anchor" href="#demo" aria-label="Permalink to &quot;demo&quot;">​</a></h2><h3 id="_1、-新建一个maven-项目" tabindex="-1">1、 新建一个maven 项目 <a class="header-anchor" href="#_1、-新建一个maven-项目" aria-label="Permalink to &quot;1、 新建一个maven 项目&quot;">​</a></h3><p>创建工程：</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span> $ mvn archetype:generate \\</span></span>
<span class="line"><span>      -DarchetypeGroupId=org.apache.flink \\</span></span>
<span class="line"><span>      -DarchetypeArtifactId=flink-quickstart-java \\</span></span>
<span class="line"><span>      -DarchetypeVersion=1.9.0</span></span></code></pre></div><p>或者在idea里面添加archetype <img src="`+l+'" alt="flink02"><img src="'+i+`" alt="flink03"></p><h3 id="创建一个-sockettextstreamwordcount-文件-加入以下代码" tabindex="-1">创建一个 SocketTextStreamWordCount 文件，加入以下代码： <a class="header-anchor" href="#创建一个-sockettextstreamwordcount-文件-加入以下代码" aria-label="Permalink to &quot;创建一个 SocketTextStreamWordCount 文件，加入以下代码：&quot;">​</a></h3><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>package org.leileitang;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>import org.apache.flink.api.common.functions.FlatMapFunction;</span></span>
<span class="line"><span>import org.apache.flink.api.java.tuple.Tuple2;</span></span>
<span class="line"><span>import org.apache.flink.streaming.api.datastream.DataStreamSource;</span></span>
<span class="line"><span>import org.apache.flink.streaming.api.datastream.SingleOutputStreamOperator;</span></span>
<span class="line"><span>import org.apache.flink.streaming.api.environment.StreamExecutionEnvironment;</span></span>
<span class="line"><span>import org.apache.flink.util.Collector;</span></span>
<span class="line"><span>public class SocketTextStreamWordCount {</span></span>
<span class="line"><span>    public static void main(String[] args) {</span></span>
<span class="line"><span>        if (args.length != 2) {</span></span>
<span class="line"><span>            System.err.println(&quot;USAGE:\\nSocketTextStreamWordCount &lt;hostname&gt; &lt;port&gt;&quot;);</span></span>
<span class="line"><span>            return;</span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>        String hostname = args[0];</span></span>
<span class="line"><span>        Integer port = Integer.parseInt(args[1]);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        // set up the streaming execution environment</span></span>
<span class="line"><span>        final StreamExecutionEnvironment env = StreamExecutionEnvironment.getExecutionEnvironment();</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        //获取数据</span></span>
<span class="line"><span>        DataStreamSource&lt;String&gt; stream = env.socketTextStream(hostname, port);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        //计数</span></span>
<span class="line"><span>        SingleOutputStreamOperator&lt;Tuple2&lt;String, Integer&gt;&gt; sum = stream.flatMap(new LineSplitter())</span></span>
<span class="line"><span>                .keyBy(0)</span></span>
<span class="line"><span>                .sum(1);</span></span>
<span class="line"><span>        sum.print();</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    public static final class LineSplitter implements FlatMapFunction&lt;String, Tuple2&lt;String, Integer&gt;&gt; {</span></span>
<span class="line"><span>        @Override</span></span>
<span class="line"><span>        public void flatMap(String s, Collector&lt;Tuple2&lt;String, Integer&gt;&gt; collector) {</span></span>
<span class="line"><span>            String[] tokens = s.toLowerCase().split(&quot;\\\\W+&quot;);</span></span>
<span class="line"><span>            for (String token : tokens) {</span></span>
<span class="line"><span>                if (token.length() &gt; 0) {</span></span>
<span class="line"><span>                    collector.collect(new Tuple2&lt;String, Integer&gt;(token, 1));</span></span>
<span class="line"><span>                }</span></span>
<span class="line"><span>            }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        }</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>接着进入工程目录，使用以下命令打包。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>mvn clean package -Dmaven.test.skip=true</span></span></code></pre></div><p><img src="`+o+`" alt="flink04"> 然后我们开启监听 9000 端口: <code>nc -l 9000 </code> 最后进入 flink 安装目录 bin 下执行以下命令跑程序：</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>cd /usr/local/Cellar/apache-flink/1.9.1/libexec/bin</span></span>
<span class="line"><span>flink run -c org.leileitang.flink.SocketTextStreamWordCount /Users/tanglei/workspace/flink/target/flink-demo-1.0-SNAPSHOT.jar 127.0.0.1 9000</span></span></code></pre></div><p><img src="`+c+'" alt="flink05"> 执行完上述命令后，我们可以在 webUI 中看到正在运行的程序： <img src="'+r+'" alt="flink06"></p><p>我们可以在 nc 监听端口中输入 text，比如： <img src="'+h+'" alt="flink07"></p><p>然后我们通过 tail 命令看一下输出的 log 文件，来观察统计结果。进入目录 apache-flink/1.9.0/libexec/log，执行以下命令:</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>cd /usr/local/Cellar/apache-flink/1.9.1/libexec/log</span></span></code></pre></div><p><img src="'+g+'" alt="flink08"></p><h4 id="总结" tabindex="-1">总结 <a class="header-anchor" href="#总结" aria-label="Permalink to &quot;总结&quot;">​</a></h4><p>本文描述了如何在 Mac 电脑上安装 Flink，及运行它。接着通过一个简单的 Flink 程序来介绍如何构建及运行Flink 程序。</p>',28)])])}const x=n(d,[["render",m]]);export{_ as __pageData,x as default};
