import{_ as a,o as n,c as p,a2 as e}from"./chunks/framework.CyLrWtQI.js";const h=JSON.parse('{"title":"Java8-流处理stream","description":"","frontmatter":{"title":"Java8-流处理stream","meta":[{"name":"description","content":"stream"},{"name":"keywords","content":"stream"}],"created":"2020/03/20","updated":"2020/03/23","tags":["stream"]},"headers":[],"relativePath":"backEnd/20200320.md","filePath":"backEnd/20200320.md","lastUpdated":1796487493000}'),l={name:"backEnd/20200320.md"};function t(i,s,c,r,o,d){return n(),p("div",null,[...s[0]||(s[0]=[e(`<h1 id="_1、流的介绍" tabindex="-1">1、流的介绍 <a class="header-anchor" href="#_1、流的介绍" aria-label="Permalink to &quot;1、流的介绍&quot;">​</a></h1><p>流：从支持数据处理操作的源生成的元素序列。</p><h1 id="_2、流的特点" tabindex="-1">2、流的特点 <a class="header-anchor" href="#_2、流的特点" aria-label="Permalink to &quot;2、流的特点&quot;">​</a></h1><ol><li>流只能遍历一次。</li><li>流的操作不会修改其数据源，而是会生成一个新的流。例如stream 的filter 操作会产生一个不包含被过滤元素的新的stream，而不是从source 删除哪些元素。</li><li>流的操作是惰性执行的，在需要其结果时才会执行，所以需要终止操作来产生结果，这个操作会强制执行之前的惰性操作。在使用终止操作之后这个流就不能使用了。</li><li>所有stream的操作必须以lambda 表达式为参数。</li><li>很容易生成数据或者List</li><li>当一个stream 是并行化的，就不需要再写多线程代码，所有对它的操作会自动并行执行。</li></ol><h1 id="_3、流和集合的区别" tabindex="-1">3、流和集合的区别 <a class="header-anchor" href="#_3、流和集合的区别" aria-label="Permalink to &quot;3、流和集合的区别&quot;">​</a></h1><ol><li>集合是一个内存中的数据结构，它包含数据结构中的目前所有的值。 集合中的每个元素都必须先算出来才能添加到集合中。 相比之下，流则是在概念上固定的数据结构（你不能添加和删除元素），其元素是按需计算的。 形象一点的例子是，集合就像存在本地硬盘上的电影，而流就像用流媒体看的电影。</li><li>集合和流的另外一个关键区别在于他们遍历数据的方式 使用Collection 接口需要用户去做迭代（比如for-each）,这称为外部迭代。相反，Stream 库使用内部迭代（它帮你把迭代做了，还把流值存在了某个地方，你只需要给出一个函数告诉怎么做就可以了。stream库的内部迭代可以自动选择一种适合你的硬件数据表示和并行实现）</li><li>集合有固定大小，流没有。</li></ol><h1 id="_4、流的组成" tabindex="-1">4、流的组成 <a class="header-anchor" href="#_4、流的组成" aria-label="Permalink to &quot;4、流的组成&quot;">​</a></h1><p>数据源（order） -&gt; 中间操作（filter -&gt; sorted -&gt; map） -&gt; 终端操作（ collect）</p><h1 id="_5、流操作的分类" tabindex="-1">5、流操作的分类 <a class="header-anchor" href="#_5、流操作的分类" aria-label="Permalink to &quot;5、流操作的分类&quot;">​</a></h1><ul><li>1.中间操作 <ul><li>无状态操作 <ul><li>filter（过滤）</li><li>map（映射）</li><li>peek （遍历）</li><li>flatMap （扁平化）</li></ul></li><li>有状态操作 <ul><li>distinct（去重）</li><li>sorted（排序）</li><li>limit（截断）</li><li>skip （跳过） 有状态操作需要在所有的数据基础上进行操作，而无状态操作只需要对当前数据进行操作和判断就可以了</li></ul></li></ul></li><li>2.终端操作 <ul><li>非短路操作 <ul><li>forEach（遍历）</li><li>collect（聚合）</li><li>reduce（归约）</li><li>max（最大值）</li><li>min（最小值）</li><li>count（计数）</li></ul></li><li>短路操作 <ul><li>allMatch（所有匹配）</li><li>anyMatch（任意匹配）</li><li>findFirst（查找首个）</li><li>findAny（查找任意）</li><li>noneMatch（不匹配）</li></ul></li></ul></li></ul><h1 id="_5-过滤filter" tabindex="-1">5. 过滤filter <a class="header-anchor" href="#_5-过滤filter" aria-label="Permalink to &quot;5. 过滤filter&quot;">​</a></h1><p>过滤（filter）：用于通过设置的条件过滤出元素.</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>List&lt;String&gt;strings = Arrays.asList(&quot;a&quot;, &quot;&quot;, &quot;b&quot;, &quot;cd&quot;, &quot;abcd&quot;,&quot;&quot;);</span></span>
<span class="line"><span>// 获取空字符串的数量</span></span>
<span class="line"><span>long count = strings.stream().filter(string -&gt; string.isEmpty()).count();</span></span></code></pre></div><h1 id="_6-映射map" tabindex="-1">6. 映射map <a class="header-anchor" href="#_6-映射map" aria-label="Permalink to &quot;6. 映射map&quot;">​</a></h1><p>映射（map）方法用于映射每个元素到对应的结果. 即将一个元素转换为另一个元素。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span> /**</span></span>
<span class="line"><span>     * map使用：将一个元素转换成另一个元素</span></span>
<span class="line"><span>     */</span></span>
<span class="line"><span>    @Test</span></span>
<span class="line"><span>    public void mapTest() {</span></span>
<span class="line"><span>        list.stream()</span></span>
<span class="line"><span>                .map(sku -&gt; sku.getSkuName())</span></span>
<span class="line"><span>                .forEach(item -&gt;</span></span>
<span class="line"><span>                        System.out.println(</span></span>
<span class="line"><span>                                JSON.toJSONString(</span></span>
<span class="line"><span>                                        item, true)));</span></span>
<span class="line"><span>    }</span></span></code></pre></div><h1 id="_7-扁平化flatmap" tabindex="-1">7.扁平化flatmap <a class="header-anchor" href="#_7-扁平化flatmap" aria-label="Permalink to &quot;7.扁平化flatmap&quot;">​</a></h1><p>扁平化（flatmap）将一个元素映射到流</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    /**</span></span>
<span class="line"><span>     * flatMap使用：将一个对象转换成流</span></span>
<span class="line"><span>     */</span></span>
<span class="line"><span>    @Test</span></span>
<span class="line"><span>    public void flatMapTest() {</span></span>
<span class="line"><span>        list.stream()</span></span>
<span class="line"><span>                .flatMap(sku -&gt; Arrays.stream(</span></span>
<span class="line"><span>                        sku.getSkuName().split(&quot;&quot;)))</span></span>
<span class="line"><span>                .forEach(item -&gt;</span></span>
<span class="line"><span>                        System.out.println(</span></span>
<span class="line"><span>                                JSON.toJSONString(</span></span>
<span class="line"><span>                                        item, true)));</span></span>
<span class="line"><span>    }</span></span></code></pre></div><h1 id="_8-peek-遍历" tabindex="-1">8. peek 遍历 <a class="header-anchor" href="#_8-peek-遍历" aria-label="Permalink to &quot;8. peek 遍历&quot;">​</a></h1><p>和foreach 遍历类似，区别在于流被他遍历后，还能被使用。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    /**</span></span>
<span class="line"><span>     * peek使用：对流中元素进行遍历操作，与forEach类似，但不会销毁流元素</span></span>
<span class="line"><span>     */</span></span>
<span class="line"><span>    @Test</span></span>
<span class="line"><span>    public void peek() {</span></span>
<span class="line"><span>        list.stream()</span></span>
<span class="line"><span>                // peek</span></span>
<span class="line"><span>                .peek(sku -&gt; System.out.println(sku.getSkuName()))</span></span>
<span class="line"><span>                .forEach(item -&gt;</span></span>
<span class="line"><span>                        System.out.println(</span></span>
<span class="line"><span>                                JSON.toJSONString(</span></span>
<span class="line"><span>                                        item, true)));</span></span>
<span class="line"><span>    }</span></span></code></pre></div><p>由上到下依次执行peek ,然后执行forEach.</p><h1 id="_9-排序sorted" tabindex="-1">9.排序sorted <a class="header-anchor" href="#_9-排序sorted" aria-label="Permalink to &quot;9.排序sorted&quot;">​</a></h1><p>排序(sorted )方法用于对流进行排序</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>  /**</span></span>
<span class="line"><span>     * sort使用：对流中元素进行排序，可选则自然排序或指定排序规则。有状态操作</span></span>
<span class="line"><span>     */</span></span>
<span class="line"><span>    @Test</span></span>
<span class="line"><span>    public void sortTest() {</span></span>
<span class="line"><span>        list.stream()</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                .peek(sku -&gt; System.out.println(sku.getSkuName()))</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                //sort</span></span>
<span class="line"><span>                .sorted(Comparator.comparing(Sku::getTotalPrice))</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                .forEach(item -&gt;</span></span>
<span class="line"><span>                        System.out.println(</span></span>
<span class="line"><span>                                JSON.toJSONString(</span></span>
<span class="line"><span>                                        item, true)));</span></span>
<span class="line"><span>    }</span></span></code></pre></div><p>#11. 限制limit 以下是分页操作的效果。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    /**</span></span>
<span class="line"><span>     * limit使用：截断前N条记录。有状态操作</span></span>
<span class="line"><span>     */</span></span>
<span class="line"><span>    @Test</span></span>
<span class="line"><span>    public void limitTest() {</span></span>
<span class="line"><span>        list.stream()</span></span>
<span class="line"><span>                .sorted(Comparator.comparing(Sku::getTotalPrice))</span></span>
<span class="line"><span>                .skip(2 * 3)</span></span>
<span class="line"><span>                // limit</span></span>
<span class="line"><span>                .limit(3)</span></span>
<span class="line"><span>                .forEach(item -&gt;</span></span>
<span class="line"><span>                        System.out.println(</span></span>
<span class="line"><span>                                JSON.toJSONString(</span></span>
<span class="line"><span>                                        item, true)));</span></span>
<span class="line"><span>    }</span></span></code></pre></div><h1 id="_12" tabindex="-1">12. <a class="header-anchor" href="#_12" aria-label="Permalink to &quot;12.&quot;">​</a></h1><h1 id="_10-去重distinct" tabindex="-1">10.去重distinct <a class="header-anchor" href="#_10-去重distinct" aria-label="Permalink to &quot;10.去重distinct&quot;">​</a></h1><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span> /**</span></span>
<span class="line"><span>     * distinct使用：对流元素进行去重。有状态操作</span></span>
<span class="line"><span>     */</span></span>
<span class="line"><span>    @Test</span></span>
<span class="line"><span>    public void distinctTest() {</span></span>
<span class="line"><span>        list.stream()</span></span>
<span class="line"><span>                .map(sku -&gt; sku.getSkuCategory())</span></span>
<span class="line"><span>                .distinct()</span></span>
<span class="line"><span>                .forEach(item -&gt;</span></span>
<span class="line"><span>                        System.out.println(</span></span>
<span class="line"><span>                                JSON.toJSONString(</span></span>
<span class="line"><span>                                        item, true)));</span></span>
<span class="line"><span>    }</span></span></code></pre></div><h1 id="_11-跳过skip" tabindex="-1">11.跳过skip <a class="header-anchor" href="#_11-跳过skip" aria-label="Permalink to &quot;11.跳过skip&quot;">​</a></h1><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>/**</span></span>
<span class="line"><span>     * skip使用：跳过前N条记录。有状态操作</span></span>
<span class="line"><span>     */</span></span>
<span class="line"><span>    @Test</span></span>
<span class="line"><span>    public void skipTest() {</span></span>
<span class="line"><span>        list.stream()</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                .sorted(Comparator.comparing(Sku::getTotalPrice))</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                // skip</span></span>
<span class="line"><span>                .skip(3)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                .forEach(item -&gt;</span></span>
<span class="line"><span>                        System.out.println(</span></span>
<span class="line"><span>                                JSON.toJSONString(</span></span>
<span class="line"><span>                                        item, true)));</span></span>
<span class="line"><span>    }</span></span></code></pre></div><h1 id="_10-归约reduce和汇总collect" tabindex="-1">10. 归约reduce和汇总collect <a class="header-anchor" href="#_10-归约reduce和汇总collect" aria-label="Permalink to &quot;10. 归约reduce和汇总collect&quot;">​</a></h1><ul><li>归约（reduce）: 将Stream 流中的元素转换成一个值</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>将stream 流中元素转换成一个值</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    Stream&lt;Integer&gt; integerStream = Lists.newArrayList(1,2,3).stream();</span></span>
<span class="line"><span>    </span></span>
<span class="line"><span>    // 求最大值</span></span>
<span class="line"><span>    integerStream.mapToInt(Integer::intValue).max();</span></span>
<span class="line"><span>    // 求最小值</span></span>
<span class="line"><span>    integerStream.mapToInt(Integer::intValue).min();</span></span>
<span class="line"><span>    // 求和</span></span>
<span class="line"><span>    integerStream.mapToInt(Integer::intValue).sum();</span></span></code></pre></div><p>stream api的reduce方法用于对stream中元素进行聚合求值，最常见的用法就是将stream中一连串的值合成为单个值，比如为一个包含一系列数值的数组求和。 reduce方法有三个重载的方法，方法签名如下</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Optional&lt;T&gt; reduce(BinaryOperator&lt;T&gt; accumulator);</span></span></code></pre></div><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>T reduce(T identity, BinaryOperator&lt;T&gt; accumulator);</span></span></code></pre></div><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>&lt;U&gt; U reduce(U identity,</span></span>
<span class="line"><span>                 BiFunction&lt;U, ? super T, U&gt; accumulator,</span></span>
<span class="line"><span>                 BinaryOperator&lt;U&gt; combiner);</span></span></code></pre></div><ul><li>第一个签名方法接受一个BinaryOperator类型的lambada表达式， 常规应用方法如下</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>List&lt;Integer&gt; numList = Arrays.asList(1,2,3,4,5);</span></span>
<span class="line"><span>int result = numList.stream().reduce((a,b) -&gt; a + b ).get();</span></span>
<span class="line"><span>System.out.println(result);</span></span></code></pre></div><p>代码实现了对numList中的元素累加。lambada表达式的a参数是表达式的执行结果的缓存，也就是表达式这一次的执行结果会被作为下一次执行的参数，而第二个参数b则是依次为stream中每个元素。如果表达式是第一次被执行，a则是stream中的第一个元素。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>int result = numList.stream().reduce((a,b) -&gt; {</span></span>
<span class="line"><span>  System.out.println(&quot;a=&quot; + a + &quot;,b=&quot; + b);</span></span>
<span class="line"><span>  return a + b;</span></span>
<span class="line"><span>} ).get();</span></span></code></pre></div><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>a=1,b=2</span></span>
<span class="line"><span>a=3,b=3</span></span>
<span class="line"><span>a=6,b=4</span></span>
<span class="line"><span>a=10,b=5</span></span></code></pre></div><p>表达式被调用了4次， 第一次a和b分别为stream的第一和第二个元素，因为第一次没有中间结果可以传递， 所以 reduce方法实现为直接将第一个元素作为中间结果传递。</p><ul><li>第二个签名方法与第一个签名的实现的唯一区别是它首次执行时表达式第一次参数并不是stream的第一个元素，而是通过签名的第一个参数identity来指定。我们来通过这个签名对之前的求和代码进行改进</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>List&lt;Integer&gt; numList = Arrays.asList(1,2,3,4,5);</span></span>
<span class="line"><span>int result = numList.stream().reduce(0,(a,b) -&gt; a + b );</span></span>
<span class="line"><span>System.out.println(result);</span></span></code></pre></div><p>其实这两种实现几乎差别，第一种比第一种仅仅多了一个字定义初始值罢了。 此外，因为存在stream为空的情况，所以第一种实现并不直接方法计算的结果，而是将计算结果用Optional来包装，我们可以通过它的get方法获得一个Integer类型的结果，而Integer允许null。第二种实现因为允许指定初始值，因此即使stream为空，也不会出现返回结果为null的情况，当stream为空，reduce为直接把初始值返回。</p><p>第三种签名的用法相较前两种稍显复杂，其实前两种实现有一个缺陷，它们的计算结果必须和stream中的元素类型相同，如上面的代码示例，stream中的类型为int，那么计算结果也必须为int，这导致了灵活性的不足，甚至无法完成某些任务， 比入我们咬对一个一系列int值求和，但是求和的结果用一个int类型已经放不下，必须升级为long类型，此实第三种签名就能发挥价值了，它不将执行结果与stream中元素的类型绑死。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>List&lt;Integer&gt; numList = Arrays.asList(Integer.MAX_VALUE,Integer.MAX_VALUE);</span></span>
<span class="line"><span>long result = numList.stream().reduce(0L,(a,b) -&gt; a + b, (a,b)-&gt; 0L );</span></span>
<span class="line"><span>System.out.println(result);</span></span></code></pre></div><p>如上代码所示，它能见int类型的列表合并成long类型的结果。 当然这只是其中一种应用罢了，犹豫拜托了类型的限制我们还可以通过他来灵活的完成许多任务，比入将一个int类型的ArrayList转换成一个String类型的ArrayList</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>List&lt;Integer&gt; numList = Arrays.asList(1, 2, 3, 4, 5, 6);</span></span>
<span class="line"><span>ArrayList&lt;String&gt; result = numList.stream().reduce(new ArrayList&lt;String&gt;(), (a, b) -&gt; {</span></span>
<span class="line"><span>    a.add(&quot;element-&quot; + Integer.toString(b));</span></span>
<span class="line"><span>    return a;</span></span>
<span class="line"><span>}, (a, b) -&gt; null);</span></span>
<span class="line"><span>System.out.println(result);</span></span></code></pre></div><p>例子：</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>       //准备数据</span></span>
<span class="line"><span>        ArrayList&lt;Order&gt; list = Lists.newArrayList();</span></span>
<span class="line"><span>        list.add(new Order(1, 2, 25.12));</span></span>
<span class="line"><span>        list.add(new Order(2, 5, 257.23));</span></span>
<span class="line"><span>        list.add(new Order(3, 3, 23332.12));</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        // 汇总商品数量和总金额</span></span>
<span class="line"><span>        Order order = list.stream()</span></span>
<span class="line"><span>                .parallel()</span></span>
<span class="line"><span>                .reduce(</span></span>
<span class="line"><span>                        // 初始化值</span></span>
<span class="line"><span>                        new Order(0, 0, 0.0),</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                        // Stream中两个元素的计算逻辑</span></span>
<span class="line"><span>                        (Order order1, Order order2) -&gt; {</span></span>
<span class="line"><span>                            System.out.println(&quot;执行 计算逻辑 方法！！！&quot;);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                            int productCount =</span></span>
<span class="line"><span>                                    order1.getProductCount()</span></span>
<span class="line"><span>                                            + order2.getProductCount();</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                            double totalAmount =</span></span>
<span class="line"><span>                                    order1.getTotalAmount()</span></span>
<span class="line"><span>                                            + order2.getTotalAmount();</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                            return new Order(0, productCount, totalAmount);</span></span>
<span class="line"><span>                        },</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                        // 并行情况下，多个并行结果如何合并</span></span>
<span class="line"><span>                        (Order order1, Order order2) -&gt; {</span></span>
<span class="line"><span>                            System.out.println(&quot;执行 合并 方法！！！&quot;);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                            int productCount =</span></span>
<span class="line"><span>                                    order1.getProductCount()</span></span>
<span class="line"><span>                                            + order2.getProductCount();</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                            double totalAmount =</span></span>
<span class="line"><span>                                    order1.getTotalAmount()</span></span>
<span class="line"><span>                                            + order2.getTotalAmount();</span></span>
<span class="line"><span></span></span>
<span class="line"><span>                            return new Order(0, productCount, totalAmount);</span></span>
<span class="line"><span>                        });</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        System.out.println(JSON.toJSONString(order, true));</span></span>
<span class="line"><span>    }</span></span></code></pre></div><ul><li>汇总（collect）：将Stream 流中的元素转换成一个容器</li></ul><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>未完待续</span></span></code></pre></div>`,57)])])}const g=a(l,[["render",t]]);export{h as __pageData,g as default};
