import{_ as a,o as n,c as e,a2 as p}from"./chunks/framework.CyLrWtQI.js";const t="/images/rancher.png",g=JSON.parse('{"title":"rancher2.3.3详细部署文档","description":"","frontmatter":{"title":"rancher2.3.3详细部署文档","meta":[{"name":"description","content":"测试文章"},{"name":"keywords","content":"测试，文章"}],"created":"2019/12/10","updated":"2019/12/10","tags":["rancher","devops","Blog"]},"headers":[],"relativePath":"devops/20191216.md","filePath":"devops/20191216.md","lastUpdated":1796487493000}'),l={name:"devops/20191216.md"};function c(o,s,i,r,d,u){return n(),e("div",null,[...s[0]||(s[0]=[p('<h1 id="rancher-简介" tabindex="-1">rancher 简介 <a class="header-anchor" href="#rancher-简介" aria-label="Permalink to &quot;rancher 简介&quot;">​</a></h1><p>rancher 是全栈化企业级容器应用解决方案</p><p>Rancher为容器提供一揽子基础架构服务：CNI兼容的网络服务、存储服务、主机管理、负载均衡、防护墙……</p><p>Rancher让上述服务跨越公有云、私有云、虚拟机、物理机环境运行，真正实现一键式应用部署和管理。</p><p>Rancher可以与各种CI/CD工具协同工作，可以实现开发、测试、预生产和生产环境的自动部署，提供整体可视化的主机、容器、网络及存储管理，大幅简化运维人员故障排除和生产部署的工作量。 <img src="'+t+`" alt="rancher"></p><h2 id="基础环境配置" tabindex="-1">基础环境配置 <a class="header-anchor" href="#基础环境配置" aria-label="Permalink to &quot;基础环境配置&quot;">​</a></h2><h3 id="主机配置" tabindex="-1">主机配置 <a class="header-anchor" href="#主机配置" aria-label="Permalink to &quot;主机配置&quot;">​</a></h3><h4 id="主机名配置" tabindex="-1">主机名配置 <a class="header-anchor" href="#主机名配置" aria-label="Permalink to &quot;主机名配置&quot;">​</a></h4><p>因为K8S的规定，主机名只支持包含 - 和 .(中横线和点)两种特殊符号，并且主机名不能出现重复。</p><ul><li>1.Hosts 配置每台主机的hosts(/etc/hosts),添加host_ip $hostname到/etc/hosts文件中。</li><li>2.CentOS关闭selinux</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>sudo sed -i &#39;s/SELINUX=enforcing/SELINUX=disabled/g&#39; /etc/selinux/config</span></span></code></pre></div><ul><li><p>3.关闭防火墙(可选)或者放行相应端口 对于刚刚接触Rancher的用户，建议在关闭防火墙的测试环境或桌面虚拟机来运行rancher，以避免出现网络通信问题。</p><ul><li>1.关闭防火墙</li></ul></li><li><p>CentOS <code>systemctl stop firewalld.service &amp;&amp; systemctl disable firewalld.service</code></p></li><li><p>Ubuntu <code>ufw disable</code></p><ul><li>2.端口放行</li></ul></li></ul><blockquote><p>端口放行请查看端口需求</p></blockquote><table tabindex="0"><thead><tr><th>PROTOCOL</th><th>PORT</th><th>DESCRIPTION</th></tr></thead><tbody><tr><td>TCP</td><td>22</td><td>Node driver SSH provisioning</td></tr><tr><td>TCP</td><td>2376</td><td>Node driver Docker daemon TLS port</td></tr><tr><td>TCP</td><td>2379</td><td>etcd client requests</td></tr><tr><td>TCP</td><td>2380</td><td>etcd peer communication</td></tr><tr><td>UDP</td><td>8472</td><td>Canal/Flannel VXLAN overlay networking</td></tr><tr><td>UDP</td><td>4789</td><td>Flannel VXLAN overlay networking on Windows cluster</td></tr><tr><td>TCP</td><td>9099</td><td>Canal/Flannel livenessProbe/readinessProbe</td></tr><tr><td>TCP</td><td>6783</td><td>Weave Port</td></tr><tr><td>UDP</td><td>6783-6784</td><td>Weave UDP Ports</td></tr><tr><td>TCP</td><td>10250</td><td>kubelet API</td></tr><tr><td>TCP</td><td>10254</td><td>Ingress controller livenessProbe/readinessProbe</td></tr><tr><td>TCP/UDP</td><td>30000- 32767</td><td>NodePort port range</td></tr></tbody></table><ul><li>4.配置主机时间、时区、系统语言 <ol><li>查看时区 <code>date -R或者timedatectl </code></li><li>修改时区 <code>ln -sf /usr/share/zoneinfo/Asia/Shanghai /etc/localtime</code> 3.修改系统语言环境</li><li>配置主机NTP时间同步</li></ol></li><li>5.配置主机DNS 对于类似Ubuntu 18这类默认使用systemd-resolve管理DNS的系统，建议禁用systemd-resolved服务，然后手动配置DNS。 操作方法：</li></ul><p>1.禁用systemd-resolved.service</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>systemctl disable systemd-resolved.service</span></span>
<span class="line"><span>systemctl stop systemd-resolved.service</span></span>
<span class="line"><span>rm -rf /etc/resolv.conf ; touch /etc/resolv.conf</span></span></code></pre></div><p>2.接着编辑/etc/resolv.conf添加DNS服务器 3.重启docker服务</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>systemctl daemon-reload ; systemctl restart docker</span></span></code></pre></div><h4 id="kernel性能调优" tabindex="-1">Kernel性能调优 <a class="header-anchor" href="#kernel性能调优" aria-label="Permalink to &quot;Kernel性能调优&quot;">​</a></h4><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>cat &gt;&gt; /etc/sysctl.conf&lt;&lt;EOF</span></span>
<span class="line"><span>net.ipv4.ip_forward=1</span></span>
<span class="line"><span>watchdog_thresh=30</span></span>
<span class="line"><span>net.bridge.bridge-nf-call-iptables=1</span></span>
<span class="line"><span>net.ipv4.neigh.default.gc_thresh1=4096</span></span>
<span class="line"><span>net.ipv4.neigh.default.gc_thresh2=6144</span></span>
<span class="line"><span>net.ipv4.neigh.default.gc_thresh3=8192</span></span>
<span class="line"><span>EOF</span></span></code></pre></div><p>数值根据实际环境自行配置，最后执行sysctl -p保存配置</p><h3 id="docker-安装配置" tabindex="-1">docker 安装配置 <a class="header-anchor" href="#docker-安装配置" aria-label="Permalink to &quot;docker 安装配置&quot;">​</a></h3><h4 id="docker-安装" tabindex="-1">Docker 安装 <a class="header-anchor" href="#docker-安装" aria-label="Permalink to &quot;Docker 安装&quot;">​</a></h4><ul><li>修改数据源 Centos7.x</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>yum install ca-certificates ;</span></span>
<span class="line"><span>update-ca-trust;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>cp /etc/yum.repos.d/CentOS-Base.repo /etc/yum.repos.d/CentOS-Base.repo-bak</span></span>
<span class="line"><span>cat &lt;&lt; &#39;EOF&#39; &gt; /etc/yum.repos.d/CentOS-Base.repo</span></span>
<span class="line"><span># CentOS-Base.repo</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># The mirror system uses the connecting IP address of the client and the</span></span>
<span class="line"><span># update status of each mirror to pick mirrors that are updated to and</span></span>
<span class="line"><span># geographically close to the client. You should use this for CentOS updates</span></span>
<span class="line"><span># unless you are manually picking other mirrors.</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span># If the mirrorlist= does not work for you, as a fall back you can try the </span></span>
<span class="line"><span># remarked out baseurl= line instead.</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span>#</span></span>
<span class="line"><span></span></span>
<span class="line"><span>[base]</span></span>
<span class="line"><span>name=CentOS-$releasever - Base - mirrors.aliyun.com</span></span>
<span class="line"><span>failovermethod=priority</span></span>
<span class="line"><span>baseurl=http://mirrors.aliyun.com/centos/$releasever/os/$basearch/</span></span>
<span class="line"><span>        http://mirrors.aliyuncs.com/centos/$releasever/os/$basearch/</span></span>
<span class="line"><span>        http://mirrors.cloud.aliyuncs.com/centos/$releasever/os/$basearch/</span></span>
<span class="line"><span>gpgcheck=1</span></span>
<span class="line"><span>gpgkey=http://mirrors.aliyun.com/centos/RPM-GPG-KEY-CentOS-7</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#released updates</span></span>
<span class="line"><span>[updates]</span></span>
<span class="line"><span>name=CentOS-$releasever - Updates - mirrors.aliyun.com</span></span>
<span class="line"><span>failovermethod=priority</span></span>
<span class="line"><span>baseurl=http://mirrors.aliyun.com/centos/$releasever/updates/$basearch/</span></span>
<span class="line"><span>        http://mirrors.aliyuncs.com/centos/$releasever/updates/$basearch/</span></span>
<span class="line"><span>        http://mirrors.cloud.aliyuncs.com/centos/$releasever/updates/$basearch/</span></span>
<span class="line"><span>gpgcheck=1</span></span>
<span class="line"><span>gpgkey=http://mirrors.aliyun.com/centos/RPM-GPG-KEY-CentOS-7</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#additional packages that may be useful</span></span>
<span class="line"><span>[extras]</span></span>
<span class="line"><span>name=CentOS-$releasever - Extras - mirrors.aliyun.com</span></span>
<span class="line"><span>failovermethod=priority</span></span>
<span class="line"><span>baseurl=http://mirrors.aliyun.com/centos/$releasever/extras/$basearch/</span></span>
<span class="line"><span>        http://mirrors.aliyuncs.com/centos/$releasever/extras/$basearch/</span></span>
<span class="line"><span>        http://mirrors.cloud.aliyuncs.com/centos/$releasever/extras/$basearch/</span></span>
<span class="line"><span>gpgcheck=1</span></span>
<span class="line"><span>gpgkey=http://mirrors.aliyun.com/centos/RPM-GPG-KEY-CentOS-7</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#additional packages that extend functionality of existing packages</span></span>
<span class="line"><span>[centosplus]</span></span>
<span class="line"><span>name=CentOS-$releasever - Plus - mirrors.aliyun.com</span></span>
<span class="line"><span>failovermethod=priority</span></span>
<span class="line"><span>baseurl=http://mirrors.aliyun.com/centos/$releasever/centosplus/$basearch/</span></span>
<span class="line"><span>        http://mirrors.aliyuncs.com/centos/$releasever/centosplus/$basearch/</span></span>
<span class="line"><span>        http://mirrors.cloud.aliyuncs.com/centos/$releasever/centosplus/$basearch/</span></span>
<span class="line"><span>gpgcheck=1</span></span>
<span class="line"><span>enabled=0</span></span>
<span class="line"><span>gpgkey=http://mirrors.aliyun.com/centos/RPM-GPG-KEY-CentOS-7</span></span>
<span class="line"><span></span></span>
<span class="line"><span>#contrib - packages by Centos Users</span></span>
<span class="line"><span>[contrib]</span></span>
<span class="line"><span>name=CentOS-$releasever - Contrib - mirrors.aliyun.com</span></span>
<span class="line"><span>failovermethod=priority</span></span>
<span class="line"><span>baseurl=http://mirrors.aliyun.com/centos/$releasever/contrib/$basearch/</span></span>
<span class="line"><span>        http://mirrors.aliyuncs.com/centos/$releasever/contrib/$basearch/</span></span>
<span class="line"><span>        http://mirrors.cloud.aliyuncs.com/centos/$releasever/contrib/$basearch/</span></span>
<span class="line"><span>gpgcheck=1</span></span>
<span class="line"><span>enabled=0</span></span>
<span class="line"><span>gpgkey=http://mirrors.aliyun.com/centos/RPM-GPG-KEY-CentOS-7</span></span>
<span class="line"><span></span></span>
<span class="line"><span>EOF</span></span></code></pre></div><h4 id="docker-ce-安装" tabindex="-1">docker-ce 安装 <a class="header-anchor" href="#docker-ce-安装" aria-label="Permalink to &quot;docker-ce 安装&quot;">​</a></h4><ul><li>centos</li></ul><blockquote><p>因为CentOS的安全限制，通过RKE安装K8S集群时候无法使用root账户。所以，建议CentOS用户使用非root用户来运docker,不管是RKE还是custom安装k8s,详情查看无法为主机配置SSH隧道。</p></blockquote><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span># 定义用户名</span></span>
<span class="line"><span>NEW_USER=rancher</span></span>
<span class="line"><span># 添加用户(可选)</span></span>
<span class="line"><span>sudo adduser $NEW_USER</span></span>
<span class="line"><span># 为新用户设置密码</span></span>
<span class="line"><span>sudo passwd $NEW_USER</span></span>
<span class="line"><span># 为新用户添加sudo权限</span></span>
<span class="line"><span>sudo echo &quot;$NEW_USER ALL=(ALL) ALL&quot; &gt;&gt; /etc/sudoers</span></span>
<span class="line"><span># 卸载旧版本Docker软件</span></span>
<span class="line"><span>sudo yum remove docker \\</span></span>
<span class="line"><span>              docker-client \\</span></span>
<span class="line"><span>              docker-client-latest \\</span></span>
<span class="line"><span>              docker-common \\</span></span>
<span class="line"><span>              docker-latest \\</span></span>
<span class="line"><span>              docker-latest-logrotate \\</span></span>
<span class="line"><span>              docker-logrotate \\</span></span>
<span class="line"><span>              docker-selinux \\</span></span>
<span class="line"><span>              docker-engine-selinux \\</span></span>
<span class="line"><span>              docker-engine \\</span></span>
<span class="line"><span>              container*</span></span>
<span class="line"><span># 定义安装版本</span></span>
<span class="line"><span>export docker_version=18.06.3</span></span>
<span class="line"><span># 对系统进行全面的更新升级，推荐升级一下（可选）</span></span>
<span class="line"><span>sudo yum update -y;</span></span>
<span class="line"><span># 安装必要的一些系统工具</span></span>
<span class="line"><span>sudo yum install -y yum-utils device-mapper-persistent-data \\</span></span>
<span class="line"><span>    lvm2 bash-completion;</span></span>
<span class="line"><span># Step 2: 添加软件源信息</span></span>
<span class="line"><span>sudo yum-config-manager --add-repo \\</span></span>
<span class="line"><span>    http://mirrors.aliyun.com/docker-ce/linux/centos/docker-ce.repo;</span></span>
<span class="line"><span># Step 3: 更新并安装 Docker-CE</span></span>
<span class="line"><span>sudo yum makecache all;</span></span>
<span class="line"><span>version=$(yum list docker-ce.x86_64 --showduplicates | sort -r|grep \${docker_version}|awk &#39;{print $2}&#39;);</span></span>
<span class="line"><span>sudo yum -y install --setopt=obsoletes=0 docker-ce-\${version} docker-ce-selinux-\${version};</span></span>
<span class="line"><span># 如果已经安装高版本Docker,可进行降级安装(可选)</span></span>
<span class="line"><span>yum downgrade --setopt=obsoletes=0 -y docker-ce-\${version} docker-ce-selinux-\${version};</span></span>
<span class="line"><span># 把当前用户加入docker组</span></span>
<span class="line"><span>sudo usermod -aG docker $NEW_USER;</span></span>
<span class="line"><span># 设置开机启动</span></span>
<span class="line"><span>sudo systemctl enable docker;</span></span></code></pre></div><blockquote><p>Docker-engine Docker-Engine Docker官方已经不推荐使用，请安装Docker-CE。</p></blockquote><h4 id="锁定docker-版本" tabindex="-1">锁定docker 版本 <a class="header-anchor" href="#锁定docker-版本" aria-label="Permalink to &quot;锁定docker 版本&quot;">​</a></h4><p>可能因为某些原因无意间执行了yum update或者apt-get -y upgrade;导致Docker版本升级。为了避免此类问题发生，建议在安装好Docker后对Docker软件进行锁定，防止Docker意外更新。</p><ul><li>centos</li></ul><ol><li>安装yum-plugin-versionlock插件</li></ol><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>yum install yum-plugin-versionlock</span></span></code></pre></div><ol start="2"><li>锁定软件包</li></ol><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>yum versionlock add docker-ce docker-ce-cli</span></span></code></pre></div><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>[root@izwz969o7lu6t9lh4ta6m5z ~]# yum versionlock add docker-ce docker-ce-cli</span></span>
<span class="line"><span>已加载插件：fastestmirror, versionlock</span></span>
<span class="line"><span>Adding versionlock on: 0:docker-ce-17.06.2.ce-3.el7.centos</span></span>
<span class="line"><span>versionlock added: 1</span></span>
<span class="line"><span>[root@izwz969o7lu6t9lh4ta6m5z ~]#</span></span></code></pre></div><ol start="3"><li>查看已锁定的软件包</li></ol><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>yum versionlock list</span></span></code></pre></div><ol start="4"><li>解锁指定的软件包</li></ol><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>yum versionlock delete &lt;软件包名称&gt;</span></span></code></pre></div><ol start="5"><li>解锁所有的软件包</li></ol><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>yum versionlock clear</span></span></code></pre></div><h4 id="docker配置" tabindex="-1">docker配置 <a class="header-anchor" href="#docker配置" aria-label="Permalink to &quot;docker配置&quot;">​</a></h4><p>对于通过systemd来管理服务的系统(比如CentOS7.X、Ubuntu16.X), Docker有两处可以配置参数: 一个是docker.service服务配置文件,一个是Docker daemon配置文件daemon.json。 1.docker.service 对于CentOS系统，docker.service默认位于/usr/lib/systemd/system/docker.service；对于Ubuntu系统，docker.service默认位于/lib/systemd/system/docker.service</p><ol start="2"><li>daemon.json daemon.json默认位于/etc/docker/daemon.json，如果没有可手动创建，基于systemd管理的系统都是相同的路径。通过修改daemon.json来改过Docker配置，也是Docker官方推荐的方法。</li></ol><blockquote><p>以下说明均基于systemd,并通过/etc/docker/daemon.json来修改配置。</p></blockquote><ol start="3"><li>配置镜像下载和上传并发数 从Docker1.12开始，支持自定义下载和上传镜像的并发数，默认值上传为3个并发，下载为5个并发。通过添加&quot;max-concurrent-downloads&quot;和&quot;max-concurrent-uploads&quot;参数对其修改:</li></ol><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>&quot;max-concurrent-downloads&quot;: 3,</span></span>
<span class="line"><span>&quot;max-concurrent-uploads&quot;: 5</span></span></code></pre></div><ol start="4"><li>配置镜像加速地址 Rancher从v1.6.15开始到v2.x.x,Rancher系统相关的所有镜像(包括1.6.x上的K8S镜像)都托管在Dockerhub仓库。Dockerhub节点在国外，国内直接拉取镜像会有些缓慢。为了加速镜像的下载，可以给Docker配置国内的镜像地址。 编辑/etc/docker/daemon.json加入以下内容</li></ol><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>{</span></span>
<span class="line"><span>&quot;registry-mirrors&quot;: [&quot;https://XXXX.mirror.aliyuncs.com/&quot;,&quot;https://IP:PORT/&quot;]</span></span>
<span class="line"><span>}</span></span></code></pre></div><blockquote><p>可以设置多个registry-mirrors地址，以数组形式书写，地址需要添加协议头(https或者http)。</p></blockquote><ol start="5"><li>配置insecure-registries\b私有仓库 Docker默认只信任TLS加密的仓库地址(https)，所有非https仓库默认无法登陆也无法拉取镜像。insecure-registries字面意思为不安全的仓库，通过添加这个参数对非https仓库进行授信。可以设置多个insecure-registries地址，以数组形式书写，地址不能添加协议头(http)。 编辑/etc/docker/daemon.json加入以下内容:</li></ol><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>{</span></span>
<span class="line"><span>&quot;insecure-registries&quot;: [&quot;192.168.1.100&quot;,&quot;IP:PORT&quot;]</span></span>
<span class="line"><span>}</span></span></code></pre></div><ol start="6"><li>配置Docker存储驱动 OverlayFS是一个新一代的联合文件系统，类似于AUFS，但速度更快，实现更简单。Docker为OverlayFS提供了两个存储驱动程序:旧版的overlay，新版的overlay2(更稳定)。 先决条件:</li></ol><ul><li>overlay2: Linux内核版本4.0或更高版本，或使用内核版本3.10.0-514+的RHEL或 CentOS。</li><li>overlay: 主机Linux内核版本3.18+</li><li>支持的磁盘文件系统 <ul><li>ext4(仅限RHEL 7.1)</li><li>xfs(RHEL7.2及更高版本)，需要启用d_type=true。</li></ul></li></ul><blockquote><p>具体详情参考 Docker Use the OverlayFS storage driver 编辑/etc/docker/daemon.json加入以下内容</p></blockquote><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>{</span></span>
<span class="line"><span>&quot;storage-driver&quot;: &quot;overlay2&quot;,</span></span>
<span class="line"><span>&quot;storage-opts&quot;: [&quot;overlay2.override_kernel_check=true&quot;]</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>7.配置日志驱动 容器在运行时会产生大量日志文件，很容易占满磁盘空间。通过配置日志驱动来限制文件大小与文件的数量。 限制单个日志文件为100M,最多产生3个日志文件</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>{</span></span>
<span class="line"><span>&quot;log-driver&quot;: &quot;json-file&quot;,</span></span>
<span class="line"><span>&quot;log-opts&quot;: {</span></span>
<span class="line"><span>    &quot;max-size&quot;: &quot;100m&quot;,</span></span>
<span class="line"><span>    &quot;max-file&quot;: &quot;3&quot;</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>8.Ubuntu\\Debian系统 ，docker info提示WARNING: No swap limit support Ubuntu\\Debian系统下，默认cgroups未开启swap account功能，这样会导致设置容器内存或者swap资源限制不生效。可以通过以下命令解决:</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span># 统一网卡名称为ethx</span></span>
<span class="line"><span>sudo sed -i &#39;s/en[[:alnum:]]*/eth0/g&#39; /etc/network/interfaces;</span></span>
<span class="line"><span>sudo sed -i &#39;s/GRUB_CMDLINE_LINUX=&quot;\\(.*\\)&quot;/GRUB_CMDLINE_LINUX=&quot;net.ifnames=0 cgroup_enable=memory swapaccount=1 biosdevname=0 \\1&quot;/g&#39; /etc/default/grub;</span></span>
<span class="line"><span>sudo update-grub;</span></span></code></pre></div><blockquote><p>注意 通过以上命令可自动配置参数，如果/etc/default/grub非默认配置，需根据实际参数做调整。 提示 以上配置完成后，建议重启一次主机。</p></blockquote><h2 id="rancher-安装" tabindex="-1">rancher 安装 <a class="header-anchor" href="#rancher-安装" aria-label="Permalink to &quot;rancher 安装&quot;">​</a></h2><h3 id="单节点在线安装" tabindex="-1">单节点在线安装 <a class="header-anchor" href="#单节点在线安装" aria-label="Permalink to &quot;单节点在线安装&quot;">​</a></h3><h4 id="配置ssl-证书并安装rancher" tabindex="-1">配置ssl 证书并安装rancher <a class="header-anchor" href="#配置ssl-证书并安装rancher" aria-label="Permalink to &quot;配置ssl 证书并安装rancher&quot;">​</a></h4><p>出于安全考虑，使用Rancher时需要SSL进行加密。SSL可以保护所有Rancher网络通信，例如登录或与集群交互。</p><ol><li>方案A-使用默认自签名证书 默认情况下，Rancher会自动生成一个用于加密的自签名证书。从您的Linux主机运行Docker命令来安装Rancher，而不需要任何其他参数:</li></ol><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>docker run -d --restart=unless-stopped \\</span></span>
<span class="line"><span>-p 80:80 -p 443:443 \\</span></span>
<span class="line"><span>-v &lt;主机路径&gt;:/var/lib/rancher/ \\</span></span>
<span class="line"><span>-v /root/var/log/auditlog:/var/log/auditlog \\</span></span>
<span class="line"><span>-e CATTLE_SYSTEM_CATALOG=bundled \\</span></span>
<span class="line"><span>-e AUDIT_LEVEL=3 \\</span></span>
<span class="line"><span>rancher/rancher:stable (或者rancher/rancher:latest)</span></span></code></pre></div><ol start="2"><li>方案B-使用您自己的自签名证书 Rancher安装可以使用自己生成的自签名证书，如果没有自签名证书，可一键生成自签名ssl证书。</li></ol><blockquote><p>提示 使用OpenSSL或其他方法创建自签名证书。 这里的证书不需要进行base64加密。 证书文件必须是PEM格式。 在您的证书文件中，包含链中的所有中间证书。有关示例，请参考SSL常见问题/故障排除。 您的Rancher安装可以使用您提供的自签名证书来加密通信。创建证书后，运行docker命令时把证书文件映射到容器中。</p></blockquote><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>docker run -d --restart=unless-stopped \\</span></span>
<span class="line"><span>  -p 80:80 -p 443:443 \\</span></span>
<span class="line"><span>  -v &lt;主机路径&gt;:/var/lib/rancher/ \\</span></span>
<span class="line"><span>  -v /var/log/rancher/auditlog:/var/log/auditlog \\</span></span>
<span class="line"><span>  -e AUDIT_LEVEL=3 \\</span></span>
<span class="line"><span>  -v /etc/&lt;CERT_DIRECTORY&gt;/tls.crt:/etc/rancher/ssl/cert.pem \\</span></span>
<span class="line"><span>  -v /etc/&lt;CERT_DIRECTORY&gt;/tls.key:/etc/rancher/ssl/key.pem \\</span></span>
<span class="line"><span>  -v /etc/&lt;CERT_DIRECTORY&gt;/cacerts.pem:/etc/rancher/ssl/cacerts.pem \\</span></span>
<span class="line"><span>  rancher/rancher:stable (或者rancher/rancher:latest)</span></span></code></pre></div><ol start="3"><li>方案C-使用权威CA机构颁发的证书</li></ol><p>如果您公开发布您的应用，理想情况下应该使用由权威CA机构颁发的证书。</p><blockquote><p>提示 证书必须是PEM格式,PEM只是一种证书类型，并不是说文件必须是PEM为后缀，具体可以查看证书类型。 确保容器包含您的证书文件和密钥文件。由于您的证书是由认可的CA签署的，因此不需要安装额外的CA证书文件。 给容器添加--no-cacerts参数禁止Rancher生成默认CA证书。 这里的证书不需要进行base64加密。 获取证书后，运行Docker命令以部署Rancher，同时指向证书文件。</p></blockquote><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>docker run -d --restart=unless-stopped \\</span></span>
<span class="line"><span>  -p 80:80 -p 443:443 \\</span></span>
<span class="line"><span>  -v &lt;主机路径&gt;:/var/lib/rancher/ \\</span></span>
<span class="line"><span>  -v /root/var/log/auditlog:/var/log/auditlog \\</span></span>
<span class="line"><span>  -e CATTLE_SYSTEM_CATALOG=bundled \\</span></span>
<span class="line"><span>  -e AUDIT_LEVEL=3 \\</span></span>
<span class="line"><span>  -v /etc/&lt;CERT_DIRECTORY&gt;/tls.crt:/etc/rancher/ssl/cert.pem \\</span></span>
<span class="line"><span>  -v /etc/&lt;CERT_DIRECTORY&gt;/tls.key:/etc/rancher/ssl/key.pem \\</span></span>
<span class="line"><span>  rancher/rancher:stable (或者rancher/rancher:latest) --no-cacerts</span></span></code></pre></div><p><a href="https://docs.rancher.cn/rancher2x/" target="_blank" rel="noreferrer">参考rancher官方文档</a></p>`,79)])])}const m=a(l,[["render",c]]);export{g as __pageData,m as default};
