import{_ as s,o as n,c as e,a2 as p}from"./chunks/framework.CyLrWtQI.js";const t="/images/vagrant01.png",l="/images/vagrant02.png",i="/images/vagrant03.png",o="/images/vagrant04.png",m=JSON.parse('{"title":"安装vagrant和virtualBox for mac","description":"","frontmatter":{"title":"安装vagrant和virtualBox for mac","meta":[{"name":"description","content":"安装vagrant和virtualBox for mac"},{"name":"keywords","content":"vagrant,virtualBox"}],"created":"2019/12/21","updated":"2019/12/21","tags":["vagrant","virtualBox"]},"headers":[],"relativePath":"devops/20191221.md","filePath":"devops/20191221.md","lastUpdated":1796487493000}'),r={name:"devops/20191221.md"};function c(d,a,g,u,h,v){return n(),e("div",null,[...a[0]||(a[0]=[p('<h1 id="下载virtualbox" tabindex="-1">下载virtualBox <a class="header-anchor" href="#下载virtualbox" aria-label="Permalink to &quot;下载virtualBox&quot;">​</a></h1><p>下载地址：<a href="https://www.virtualbox.org/wiki/Downloads" target="_blank" rel="noreferrer">https://www.virtualbox.org/wiki/Downloads</a></p><h1 id="下载vagrant" tabindex="-1">下载vagrant <a class="header-anchor" href="#下载vagrant" aria-label="Permalink to &quot;下载vagrant&quot;">​</a></h1><p>下载地址：<a href="https://www.vagrantup.com/downloads.html" target="_blank" rel="noreferrer">https://www.vagrantup.com/downloads.html</a></p><h1 id="vagrant-使用说明" tabindex="-1">vagrant 使用说明 <a class="header-anchor" href="#vagrant-使用说明" aria-label="Permalink to &quot;vagrant 使用说明&quot;">​</a></h1><h2 id="查看版本号" tabindex="-1">查看版本号 <a class="header-anchor" href="#查看版本号" aria-label="Permalink to &quot;查看版本号&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>vagrant -v</span></span>\n<span class="line"><span>Vagrant 2.2.6</span></span></code></pre></div><h2 id="安装完毕-接下来开始体验" tabindex="-1">安装完毕，接下来开始体验； <a class="header-anchor" href="#安装完毕-接下来开始体验" aria-label="Permalink to &quot;安装完毕，接下来开始体验；&quot;">​</a></h2><p><em>体验</em> 注意：体验之前请再三确认virtualbox已经安装成功，最好是双击图标启动virtualbox，确认能够启动成功；</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>vagrant box list</span></span>\n<span class="line"><span>There are no installed boxes! Use `vagrant box add` to add some.</span></span></code></pre></div><p>检查已有的虚拟机列表vagrant box list，提示还没有任何虚拟机：</p><h2 id="查找镜像" tabindex="-1">查找镜像 <a class="header-anchor" href="#查找镜像" aria-label="Permalink to &quot;查找镜像&quot;">​</a></h2><p>去虚拟机镜像仓库找个合适的镜像，地址是：<a href="https://app.vagrantup.com/boxes/search" target="_blank" rel="noreferrer">https://app.vagrantup.com/boxes/search</a> ，如下图，咱们用centos来完成初次体验吧，点击红框位置： <img src="'+t+'" alt="vagrant"> 在新页面中，点击下图红框中的&quot;New&quot;按钮，即可看到使用该虚拟机的命令： <img src="'+l+'" alt="vagrant"></p><h2 id="vagrant-init" tabindex="-1">vagrant init <a class="header-anchor" href="#vagrant-init" aria-label="Permalink to &quot;vagrant init&quot;">​</a></h2><p>按照上图的提示，在命令行执行vagrant init centos/7，即可在当前目录生成此虚拟机的配置文件Vagrantfile：</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span> vagrant init centos/7</span></span>\n<span class="line"><span>A `Vagrantfile` has been placed in this directory. You are now</span></span>\n<span class="line"><span>ready to `vagrant up` your first virtual environment! Please read</span></span>\n<span class="line"><span>the comments in the Vagrantfile as well as documentation on</span></span>\n<span class="line"><span>`vagrantup.com` for more information on using Vagrant.</span></span></code></pre></div><p>打开Vagrantfile看看，如下图，只有少量信息，看来主要用的都是默认配置： <img src="'+i+`" alt="vagrant"></p><h2 id="启动" tabindex="-1">启动 <a class="header-anchor" href="#启动" aria-label="Permalink to &quot;启动&quot;">​</a></h2><p>执行命令启动虚拟机，接下来需要等待10分钟左右，控制台输出以下信息表示启动虚拟机成功</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>➜ virtualBoxVMs vagrant up</span></span>
<span class="line"><span>Bringing machine &#39;default&#39; up with &#39;virtualbox&#39; provider...</span></span>
<span class="line"><span>==&gt; default: Importing base box &#39;centos/7&#39;...</span></span>
<span class="line"><span>==&gt; default: Matching MAC address for NAT networking...</span></span>
<span class="line"><span>==&gt; default: Checking if box &#39;centos/7&#39; version &#39;1811.02&#39; is up to date...</span></span>
<span class="line"><span>==&gt; default: A newer version of the box &#39;centos/7&#39; for provider &#39;virtualbox&#39; is</span></span>
<span class="line"><span>==&gt; default: available! You currently have version &#39;1811.02&#39;. The latest is version</span></span>
<span class="line"><span>==&gt; default: &#39;1905.1&#39;. Run \`vagrant box update\` to update.</span></span>
<span class="line"><span>==&gt; default: Setting the name of the VM: virtualBoxVMs_default_1576860342143_34384</span></span>
<span class="line"><span>==&gt; default: Clearing any previously set network interfaces...</span></span>
<span class="line"><span>==&gt; default: Preparing network interfaces based on configuration...</span></span>
<span class="line"><span>    default: Adapter 1: nat</span></span>
<span class="line"><span>==&gt; default: Forwarding ports...</span></span>
<span class="line"><span>    default: 22 (guest) =&gt; 2222 (host) (adapter 1)</span></span>
<span class="line"><span>==&gt; default: Booting VM...</span></span>
<span class="line"><span>==&gt; default: Waiting for machine to boot. This may take a few minutes...</span></span>
<span class="line"><span>    default: SSH address: 127.0.0.1:2222</span></span>
<span class="line"><span>    default: SSH username: vagrant</span></span>
<span class="line"><span>    default: SSH auth method: private key</span></span>
<span class="line"><span>    default:</span></span>
<span class="line"><span>    default: Vagrant insecure key detected. Vagrant will automatically replace</span></span>
<span class="line"><span>    default: this with a newly generated keypair for better security.</span></span>
<span class="line"><span>    default:</span></span>
<span class="line"><span>    default: Inserting generated public key within guest...</span></span>
<span class="line"><span>    default: Removing insecure key from the guest if it&#39;s present...</span></span>
<span class="line"><span>    default: Key inserted! Disconnecting and reconnecting using new SSH key...</span></span>
<span class="line"><span>==&gt; default: Machine booted and ready!</span></span>
<span class="line"><span>[default] No Virtualbox Guest Additions installation found.</span></span>
<span class="line"><span>Loaded plugins: fastestmirror</span></span>
<span class="line"><span>Loading mirror speeds from cached hostfile</span></span>
<span class="line"><span> * base: ftp.sjtu.edu.cn</span></span>
<span class="line"><span> * extras: ftp.sjtu.edu.cn</span></span>
<span class="line"><span> * updates: mirrors.163.com</span></span>
<span class="line"><span>Resolving Dependencies</span></span>
<span class="line"><span>--&gt; Running transaction check</span></span>
<span class="line"><span>---&gt; Package centos-release.x86_64 0:7-6.1810.2.el7.centos will be updated</span></span>
<span class="line"><span>---&gt; Package centos-release.x86_64 0:7-7.1908.0.el7.centos will be an update</span></span>
<span class="line"><span>--&gt; Finished Dependency Resolution</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Dependencies Resolved</span></span>
<span class="line"><span></span></span>
<span class="line"><span>================================================================================</span></span>
<span class="line"><span> Package Arch Version Repository Size</span></span>
<span class="line"><span>================================================================================</span></span>
<span class="line"><span>Updating:</span></span>
<span class="line"><span> centos-release x86_64 7-7.1908.0.el7.centos base 26 k</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Transaction Summary</span></span>
<span class="line"><span>================================================================================</span></span>
<span class="line"><span>Upgrade 1 Package</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Total download size: 26 k</span></span>
<span class="line"><span>Downloading packages:</span></span>
<span class="line"><span>No Presto metadata available for base</span></span>
<span class="line"><span>Public key for centos-release-7-7.1908.0.el7.centos.x86_64.rpm is not installed</span></span>
<span class="line"><span>warning: /var/cache/yum/x86_64/7/base/packages/centos-release-7-7.1908.0.el7.centos.x86_64.rpm: Header V3 RSA/SHA256 Signature, key ID f4a80eb5: NOKEY</span></span>
<span class="line"><span>Retrieving key from file:///etc/pki/rpm-gpg/RPM-GPG-KEY-CentOS-7</span></span>
<span class="line"><span>Importing GPG key 0xF4A80EB5:</span></span>
<span class="line"><span> Userid : &quot;CentOS-7 Key (CentOS 7 Official Signing Key) &lt;security@centos.org&gt;&quot;</span></span>
<span class="line"><span> Fingerprint: 6341 ab27 53d7 8a78 a7c2 7bb1 24c6 a8a7 f4a8 0eb5</span></span>
<span class="line"><span> Package : centos-release-7-6.1810.2.el7.centos.x86_64 (@anaconda)</span></span>
<span class="line"><span> From : /etc/pki/rpm-gpg/RPM-GPG-KEY-CentOS-7</span></span>
<span class="line"><span>Running transaction check</span></span>
<span class="line"><span>Running transaction test</span></span>
<span class="line"><span>Transaction test succeeded</span></span>
<span class="line"><span>Running transaction</span></span>
<span class="line"><span>  Updating : centos-release-7-7.1908.0.el7.centos.x86_64 1/2</span></span>
<span class="line"><span>  Cleanup : centos-release-7-6.1810.2.el7.centos.x86_64 2/2</span></span>
<span class="line"><span>  Verifying : centos-release-7-7.1908.0.el7.centos.x86_64 1/2</span></span>
<span class="line"><span>  Verifying : centos-release-7-6.1810.2.el7.centos.x86_64 2/2</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Updated:</span></span>
<span class="line"><span>  centos-release.x86_64 0:7-7.1908.0.el7.centos</span></span>
<span class="line"><span></span></span>
<span class="line"><span>Complete!</span></span>
<span class="line"><span>Loaded plugins: fastestmirror</span></span>
<span class="line"><span>Loading mirror speeds from cached hostfile</span></span>
<span class="line"><span> * base: ftp.sjtu.edu.cn</span></span>
<span class="line"><span> * extras: ftp.sjtu.edu.cn</span></span>
<span class="line"><span> * updates: mirrors.163.com</span></span></code></pre></div><h2 id="ssh登录" tabindex="-1">ssh登录： <a class="header-anchor" href="#ssh登录" aria-label="Permalink to &quot;ssh登录：&quot;">​</a></h2><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>vagrant ssh</span></span></code></pre></div><p>登录成功后，查看虚拟机操作系统版本，可见是centos7.6：</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>[vagrant@localhost ~]$ cat /etc/redhat-release</span></span>
<span class="line"><span>CentOS Linux release 7.7.1908 (Core)</span></span></code></pre></div><p>退出ssh，回到控制台：</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>exit</span></span></code></pre></div><h2 id="基本命令" tabindex="-1">基本命令 <a class="header-anchor" href="#基本命令" aria-label="Permalink to &quot;基本命令&quot;">​</a></h2><ul><li>关闭虚拟机：</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>vagrant halt</span></span></code></pre></div><ul><li>启动虚拟机：</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>vagrant up</span></span></code></pre></div><ul><li>重启虚拟机：</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>vagrant reload</span></span></code></pre></div><ul><li>删除虚拟机：</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>vagrant destroy</span></span></code></pre></div><h2 id="修改配置" tabindex="-1">修改配置 <a class="header-anchor" href="#修改配置" aria-label="Permalink to &quot;修改配置&quot;">​</a></h2><p>接下来尝试修改虚拟机的配置文件Vagrantfile，在Vagrantfile中添加如下图红框中的内容，作用是将虚拟机内存设置为2G： <img src="`+o+'" alt="vagrant"> 执行vagrant reload重启虚拟机，然后执行vagrant ssh进入虚拟机，执行free -m查看内存情况，可见设置已经生效： (base) zhaoqindeMBP:18 zhaoqin$ vagrant ssh Last login: Sun Aug 18 08:09:43 2019 from 10.0.2.2 [vagrant@localhost ~]$ free -m total used free shared buff/cache available Mem: 1838 70 1655 8 112 1624 Swap: 2047 0 2047 至此，Mac下的vagrant安装和体验就完成了，希望本文能给您一些参考，帮助您快速搭建虚拟机环境。</p>',37)])])}const f=s(r,[["render",c]]);export{m as __pageData,f as default};
