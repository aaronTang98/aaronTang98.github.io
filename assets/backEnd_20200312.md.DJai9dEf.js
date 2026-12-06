import{_ as n,o as s,c as p,a2 as t}from"./chunks/framework.CyLrWtQI.js";const h=JSON.parse('{"title":"Java8-函数式编程","description":"","frontmatter":{"title":"Java8-函数式编程","meta":[{"name":"description","content":"lambda"},{"name":"keywords","content":"lambda"}],"created":"2020/03/12","updated":"2020/03/12","tags":["lambda"]},"headers":[],"relativePath":"backEnd/20200312.md","filePath":"backEnd/20200312.md","lastUpdated":1796487493000}'),e={name:"backEnd/20200312.md"};function l(i,a,c,o,r,d){return s(),p("div",null,[...a[0]||(a[0]=[t(`<h1 id="为什么java8-的lambda-这么受关注" tabindex="-1">为什么java8 的Lambda 这么受关注？ <a class="header-anchor" href="#为什么java8-的lambda-这么受关注" aria-label="Permalink to &quot;为什么java8 的Lambda 这么受关注？&quot;">​</a></h1><p>Java8可以用Lambda表达式很简便的写出复杂的处理集合的逻辑。Lambda 可以理解为一种匿名函数的代替。使用它可以简化代码，提高开发效率。</p><h1 id="函数编程演化历程" tabindex="-1">函数编程演化历程 <a class="header-anchor" href="#函数编程演化历程" aria-label="Permalink to &quot;函数编程演化历程&quot;">​</a></h1><p>函数编程演化历程</p><ul><li>1.将业务逻辑直接写死在代码里。</li><li>2.将单一维度的条件做为参数传入方法中。方法内根据参数进行业务逻辑实现。</li><li>3.将多个维度的条件做为参数传入方法中。业务实现需要根据不同的参数处理不同逻辑。</li><li>4.将业务逻辑封装为一个实体类，方法接受实体类为参数，方法内部调用实体类的处理逻辑。</li><li>5.调用方法时不在创建实体类，而是使用匿名函数的形式替代。</li><li>6.使用Lambda表达式替代匿名函数的形式，做为方法的参数。真正实现判断逻辑参数化传递。</li></ul><h1 id="函数编程" tabindex="-1">函数编程 <a class="header-anchor" href="#函数编程" aria-label="Permalink to &quot;函数编程&quot;">​</a></h1><p>函数式编程是一种编程范式，我们常见的编程范式有命令式编程（Imperative programming），函数式编程，逻辑式编程，常见的面向对象编程是也是一种命令式编程。</p><p>命令式编程是面向计算机硬件的抽象，有变量（对应着存储单元），赋值语句（获取，存储指令），表达式（内存引用和算术运算）和控制语句（跳转指令），一句话，命令式程序就是一个冯诺依曼机的指令序列。而函数式编程是面向数学的抽象，将计算描述为一种表达式求值，一句话，函数式程序就是一个表达式。</p><p>函数式编程中的函数这个术语不是指计算机中的函数（实际上是Subroutine），而是指数学中的函数，即自变量的映射。也就是说一个函数的值仅决定于函数参数的值，不依赖其他状态。比如sqrt(x)函数计算x的平方根，只要x不变，不论什么时候调用，调用几次，值都是不变的。在函数式语言中，函数作为一等公民，可以在任何地方定义，在函数内或函数外，可以作为函数的参数和返回值，可以对函数进行组合。</p><h1 id="lambda表达式" tabindex="-1">Lambda表达式 <a class="header-anchor" href="#lambda表达式" aria-label="Permalink to &quot;Lambda表达式&quot;">​</a></h1><h2 id="lambda表达式的两种形式" tabindex="-1">Lambda表达式的两种形式 <a class="header-anchor" href="#lambda表达式的两种形式" aria-label="Permalink to &quot;Lambda表达式的两种形式&quot;">​</a></h2><ul><li><p>(parameters) -&gt; expression</p></li><li><p>(parameters) -&gt;{ statements; } 以下是lambda表达式的重要特征:</p></li><li><p>可选类型声明：不需要声明参数类型，编译器可以统一识别参数值。</p></li><li><p>可选的参数圆括号：一个参数无需定义圆括号，但多个参数需要定义圆括号。</p></li><li><p>可选的大括号：如果主体包含了一个语句，就不需要使用大括号。</p></li><li><p>可选的返回关键字：如果主体只有一个表达式返回值则编译器会自动返回值，大括号需要指定明表达式返回了一个数值。</p></li></ul><p>例如</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span></span></span>
<span class="line"><span>// 1. 不需要参数</span></span>
<span class="line"><span>() -&gt; 5 ;</span></span>
<span class="line"><span>() -&gt; System.out.println(&quot;hello world&quot;);</span></span>
<span class="line"><span>  </span></span>
<span class="line"><span>// 2. 接收一个参数</span></span>
<span class="line"><span>x -&gt; 2 * x ;</span></span>
<span class="line"><span>() -&gt; System.out.println(&quot;hello world&quot;);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>// 3. 没有参数逻辑复杂</span></span>
<span class="line"><span>（） -&gt; {</span></span>
<span class="line"><span>    System.out.println(&quot;hello world1&quot;);</span></span>
<span class="line"><span>    System.out.println(&quot;hello world2&quot;);</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span>// 3. 接受2个参数(数字)</span></span>
<span class="line"><span>BinaryOperator&lt;Long&gt; functionAdd = (x,y)-&gt; x + y ;</span></span>
<span class="line"><span>Long result = functionAdd(1L,2L);</span></span>
<span class="line"><span>  </span></span>
<span class="line"><span>// 4. 接收2个int型整数,显示声明参数类型</span></span>
<span class="line"><span>(int x, int y) -&gt; x + y  </span></span>
<span class="line"><span>  </span></span>
<span class="line"><span>// 5. 接受一个 string 对象,并在控制台打印,不返回任何值(看起来像是返回void)  </span></span>
<span class="line"><span>(String s) -&gt; System.out.print(s)</span></span></code></pre></div><p>以上就是lambda的介绍。</p><h1 id="函数式接口介绍" tabindex="-1">函数式接口介绍 <a class="header-anchor" href="#函数式接口介绍" aria-label="Permalink to &quot;函数式接口介绍&quot;">​</a></h1><p>通常Lambda表达式是用在函数式接口上使用的。从Java8开始引入了函数式接口，其说明比较简单:函数式接口(Functional Interface)就是一个有且仅有一个抽象方法，但是可以有多个非抽象方法的接口。 java8引入@FunctionalInterface 注解声明该接口是一个函数式接口。</p><p>语法定义</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>@FunctionalInterface</span></span>
<span class="line"><span>public interface ICollectionService {</span></span>
<span class="line"><span>    void test();</span></span>
<span class="line"><span>}</span></span></code></pre></div><h1 id="常用的函数式接口" tabindex="-1">常用的函数式接口 <a class="header-anchor" href="#常用的函数式接口" aria-label="Permalink to &quot;常用的函数式接口&quot;">​</a></h1><table tabindex="0"><thead><tr><th>接口</th><th>参数</th><th>返回类型</th><th>描述</th></tr></thead><tbody><tr><td>Predicate&lt;T&gt;</td><td>T</td><td>boolean</td><td>用于判别一个对象</td></tr><tr><td>Consumer&lt;T&gt;</td><td>T</td><td>void</td><td>用于接收一个对象进行处理但没有返回</td></tr><tr><td>Function&lt;T,R&gt;</td><td>T</td><td>R</td><td>转换一个对象为不同类型的对象</td></tr><tr><td>Supplier&lt;T&gt;</td><td>None</td><td>T</td><td>提供一个对象</td></tr><tr><td>UnaryOperator&lt;T&gt;</td><td>T</td><td>T</td><td>接收对象并返回同类型的对象</td></tr><tr><td>BinaryOperator&lt;T&gt;</td><td>(T,T)</td><td>T</td><td>接收两个同类型的对象，并返回一个原类型的对象</td></tr></tbody></table><h2 id="predicate" tabindex="-1">Predicate <a class="header-anchor" href="#predicate" aria-label="Permalink to &quot;Predicate&quot;">​</a></h2><p>java.util.function.Predicate&lt;T&gt; 接口定义了一个名叫 test 的抽象方法，它接受泛型 T 对象，并返回一个boolean值。在对类型 T进行断言判断时，可以使用这个接口。通常称为断言性接口。 例如</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>@FunctionalInterface</span></span>
<span class="line"><span>public interface PredicateTest&lt;T&gt; {</span></span>
<span class="line"><span>    boolean test(T t);</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>@SpringBootTest</span></span>
<span class="line"><span>class LambdaTestApplicationTests {</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    //借助Lambda 表达式实现Predicate test方法</span></span>
<span class="line"><span>    @Test</span></span>
<span class="line"><span>    public void test3(){</span></span>
<span class="line"><span>        PredicateTest&lt;String&gt; predicateTest = (str)-&gt;str.isEmpty()||str.trim().isEmpty();</span></span>
<span class="line"><span>        System.out.println(predicateTest.test(&quot;&quot;));</span></span>
<span class="line"><span>        System.out.println(predicateTest.test(&quot; &quot;));</span></span>
<span class="line"><span>        System.out.println(predicateTest.test(&quot; as&quot;));</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>}</span></span></code></pre></div><h2 id="consumer" tabindex="-1">Consumer <a class="header-anchor" href="#consumer" aria-label="Permalink to &quot;Consumer&quot;">​</a></h2><p>java.util.function.Consumer&lt;T&gt;接口定义了一个名叫 accept 的抽象方法，它接受泛型T，没有返回值(void)。如果需要访问类型 T 的对象，并对其执行某些操作，可以使用这个接口，通常称为消费性接口。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    @FunctionalInterface</span></span>
<span class="line"><span>    public interface ConsumerTest&lt;T&gt; {</span></span>
<span class="line"><span>        void accept(T t);</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  /**</span></span>
<span class="line"><span>     * 借助Lambda表达式实现Consumer accept方法</span></span>
<span class="line"><span>     */</span></span>
<span class="line"><span>    @Test</span></span>
<span class="line"><span>    public void test4(){</span></span>
<span class="line"><span>        ConsumerTest&lt;Collection&gt; consumerTest = collection -&gt;{</span></span>
<span class="line"><span>            if (!CollectionUtils.isEmpty(collection)){</span></span>
<span class="line"><span>                for (Object o : collection) {</span></span>
<span class="line"><span>                    System.out.println(o);</span></span>
<span class="line"><span>                }</span></span>
<span class="line"><span>            }</span></span>
<span class="line"><span>        };</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        List&lt;String&gt; list = new ArrayList&lt;String&gt;();</span></span>
<span class="line"><span>        list.add(&quot;1&quot;);</span></span>
<span class="line"><span>        list.add(&quot;2&quot;);</span></span>
<span class="line"><span>        list.add(&quot;3&quot;);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>        consumerTest.accept(list);</span></span>
<span class="line"><span>    }</span></span></code></pre></div><h2 id="function" tabindex="-1">Function <a class="header-anchor" href="#function" aria-label="Permalink to &quot;Function&quot;">​</a></h2><p>java.util.function.Function&lt;T, R&gt;接口定义了一个叫作apply的方法，它接受一个泛型T的对象，并返回一个泛型R的对象。如果需要定义一个Lambda，将输入的信息映射到输出，可以使用这个接口(比如提取苹果的重量，或把字符串映射为它的长度),通常称为功能性接口。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    @FunctionalInterface</span></span>
<span class="line"><span>    public interface FunctionTest&lt;T,R&gt; {</span></span>
<span class="line"><span>        R apply(T t);</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    @Test</span></span>
<span class="line"><span>    public void test5() {</span></span>
<span class="line"><span>        FunctionTest&lt;String, String&gt; functionTest = password -&gt; Base64.getEncoder().encodeToString(password.getBytes());</span></span>
<span class="line"><span>        System.out.println(functionTest.apply(&quot;123456&quot;));</span></span>
<span class="line"><span>    }</span></span></code></pre></div><h2 id="supplier" tabindex="-1">Supplier <a class="header-anchor" href="#supplier" aria-label="Permalink to &quot;Supplier&quot;">​</a></h2><p>java.util.function.Supplier&lt;T&gt;接口定义了一个get的抽象方法，它没有参数，返回一个泛型T的对象，这类似于一个工厂方法,通常称为功能性接口。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    @FunctionalInterface</span></span>
<span class="line"><span>    public interface SupplierTest&lt;T&gt; {</span></span>
<span class="line"><span>        T get();</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>    @Test</span></span>
<span class="line"><span>    public void test6(){</span></span>
<span class="line"><span>        int[] arr = {100,0,-50,880,99,33,-30};</span></span>
<span class="line"><span>        SupplierTest&lt;Integer&gt; s = ()-&gt;{</span></span>
<span class="line"><span>            int max = arr[0];</span></span>
<span class="line"><span>            //遍历数组,获取数组中的其他元素</span></span>
<span class="line"><span>            for (int i : arr) {</span></span>
<span class="line"><span>                //使用其他的元素和最大值比较</span></span>
<span class="line"><span>                if(i&gt;max){</span></span>
<span class="line"><span>                    //如果i大于max,则替换max作为最大值</span></span>
<span class="line"><span>                    max = i;</span></span>
<span class="line"><span>                }</span></span>
<span class="line"><span>            }</span></span>
<span class="line"><span>            //返回最大值</span></span>
<span class="line"><span>            return max;</span></span>
<span class="line"><span>        };</span></span>
<span class="line"><span>       System.out.println(s.get().intValue());</span></span>
<span class="line"><span>    }</span></span></code></pre></div><h2 id="unaryoperator" tabindex="-1">UnaryOperator <a class="header-anchor" href="#unaryoperator" aria-label="Permalink to &quot;UnaryOperator&quot;">​</a></h2><p>java.util.function.UnaryOperator&lt;T&gt; 定义了一个identity方法. 这个接口，只接收一个泛型参数T，集成Function接口，也就是说，传入泛型T类型的参数，调用apply后，返回也T类型的参数；这个接口定义了一个静态方法，返回泛型对象的本身；</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    @Test</span></span>
<span class="line"><span>    public void test7() {</span></span>
<span class="line"><span>        UnaryOperator&lt;Integer&gt; test = x -&gt; x + 100;</span></span>
<span class="line"><span>        System.out.println(test.apply(100));</span></span>
<span class="line"><span>    }</span></span></code></pre></div><h2 id="binaryoperator" tabindex="-1">BinaryOperator <a class="header-anchor" href="#binaryoperator" aria-label="Permalink to &quot;BinaryOperator&quot;">​</a></h2><p>java.util.function.BinaryOperator&lt;T&gt;接口用于执行lambda表达式并返回一个T类型的返回值。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>    /**</span></span>
<span class="line"><span>     * 接收两个同类型的对象，并返回一个原类型的对象</span></span>
<span class="line"><span>     */</span></span>
<span class="line"><span>    @Test</span></span>
<span class="line"><span>    public void test8(){</span></span>
<span class="line"><span>        BinaryOperator&lt;Integer&gt; add = (n1, n2) -&gt; n1 + n2;</span></span>
<span class="line"><span>        //apply方法用于接收参数，并返回BinaryOperator中的Integer类型</span></span>
<span class="line"><span>        System.out.println(add.apply(3, 4));</span></span>
<span class="line"><span>    }</span></span></code></pre></div><h2 id="biconsumer" tabindex="-1">BiConsumer <a class="header-anchor" href="#biconsumer" aria-label="Permalink to &quot;BiConsumer&quot;">​</a></h2><p>这个接口接收两个泛型参数，跟Consumer一样，都有一个 accept方法，只不过，这里的，接收两个泛型参数，对这两个参数做下消费处理；使用这个函数式接口的终端操作有map的遍历；下面看下面的例子，两个参数消费数据的.可以看到，Map接口的终端操作，forEach的参数就是BiConsumer函数接口，对HashMap 的数据进行消费；BiConsumer函数接口还有一个默认函数，andThen，接收一个BiConsumer接口，先执行本接口的，再执行传入的参数。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>Map&lt;String, String&gt; map = new HashMap&lt;&gt;();</span></span>
<span class="line"><span>        map.put(&quot;a&quot;, &quot;a&quot;);</span></span>
<span class="line"><span>        map.put(&quot;b&quot;, &quot;b&quot;);</span></span>
<span class="line"><span>        map.put(&quot;c&quot;, &quot;c&quot;);</span></span>
<span class="line"><span>        map.put(&quot;d&quot;, &quot;d&quot;);</span></span>
<span class="line"><span>        map.forEach((k, v) -&gt; {</span></span>
<span class="line"><span>            System.out.println(k);</span></span>
<span class="line"><span>            System.out.println(v);</span></span>
<span class="line"><span>        });</span></span></code></pre></div><h1 id="方法引用" tabindex="-1">方法引用 <a class="header-anchor" href="#方法引用" aria-label="Permalink to &quot;方法引用&quot;">​</a></h1><p>有时候我们不是必须要自己重写某个匿名内部类的方法，我们可以可以利用 lambda表达式的接口快速指向一个已经被实现的方法。 调用特定方法的lambda表达式的一种快捷写法，可以让你重复使用现有的方法定义，并像lambda表达式一样传递他们。</p><p>语法： 方法归属者::方法名 静态方法的归属者为类名，普通方法归属者为对象</p><p>指向静态方法的方法引用</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>public void test(){</span></span>
<span class="line"><span>     Consumer&lt;String&gt; consumer = (String s) -&gt; Integer.parseInt(s);</span></span>
<span class="line"><span>        Consumer&lt;String&gt; consumer1 = Integer::parseInt;</span></span>
<span class="line"><span>}</span></span></code></pre></div><p>指向对象的实例方法引用</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>StringBuilder stringBuilder = new StringBuilder();</span></span>
<span class="line"><span>  Consumer&lt;String&gt; consumer = (String s) -&gt; stringBuilder.append(s);</span></span>
<span class="line"><span>  Consumer&lt;String&gt; consumer1 = stringBuilder::append;</span></span></code></pre></div>`,49)])])}const g=n(e,[["render",l]]);export{h as __pageData,g as default};
