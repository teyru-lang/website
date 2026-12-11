/** The three locales the landing page ships. */
export const LANGS = ["zh-TW", "zh-CN", "en"] as const;

export type Lang = (typeof LANGS)[number];

export type MessageKey =
  | "description"
  | "tagline"
  | "docsCta"
  | "installLabel"
  | "requiresNote"
  | "copy"
  | "copied"
  | "factsTitle"
  | "factNativeLabel"
  | "factNativeText"
  | "factBackendLabel"
  | "factBackendText"
  | "factToolingLabel"
  | "factToolingText"
  | "factStdlibLabel"
  | "factStdlibText"
  | "factDigestLabel"
  | "factDigestText"
  | "factZipLabel"
  | "factZipText"
  | "factZoneLabel"
  | "factZoneText"
  | "factLombokLabel"
  | "factLombokText"
  | "factWebLabel"
  | "factWebText"
  | "factSessionLabel"
  | "factSessionText"
  | "factValidationLabel"
  | "factValidationText"
  | "factUploadLabel"
  | "factUploadText"
  | "factHttpLabel"
  | "factHttpText"
  | "factWebSocketLabel"
  | "factWebSocketText"
  | "factThreadsLabel"
  | "factThreadsText"
  | "factJsonLabel"
  | "factJsonText"
  | "factGcLabel"
  | "factGcText"
  | "factCharsetLabel"
  | "factCharsetText"
  | "factFileLabel"
  | "factFileText"
  | "factSseLabel"
  | "factSseText"
  | "factSqlLabel"
  | "factSqlText"
  | "factTraceLabel"
  | "factTraceText"
  | "footerDocs"
  | "footerGithub"
  | "themeLabel"
  | "langLabel";

export type Messages = Readonly<Record<MessageKey, string>>;

/** Native names: the language control reads the same whichever locale is active. */
export const LANG_LABELS: Readonly<Record<Lang, string>> = {
  "zh-TW": "繁體中文",
  "zh-CN": "简体中文",
  en: "English",
};

/** Value for `og:locale`. */
export const LANG_OG_LOCALES: Readonly<Record<Lang, string>> = {
  "zh-TW": "zh_TW",
  "zh-CN": "zh_CN",
  en: "en_US",
};

/** Shown in the footer; a command, so it is identical in every locale. */
export const INSTALL_COMMAND = "go install github.com/teyru-lang/Teyru/cmd/teyru@latest";

const zhTW: Messages = {
  description:
    "Teyru 是一門 Java 形狀的程式語言，直接編譯成原生執行檔：.teyru 原始碼經由 Go 編譯器與 C 交給 clang/LLVM。沒有 JVM，沒有 bytecode。",
  tagline: "Java 形狀的語言，直接編譯成原生執行檔。沒有 JVM，沒有 bytecode。",
  docsCta: "閱讀文件",
  installLabel: "安裝編譯器",
  requiresNote: "需要 Go，以及 clang 或 gcc。",
  copy: "複製",
  copied: "已複製",
  factsTitle: "它是什麼",
  factNativeLabel: "原生執行檔",
  factNativeText: "經由 Go 前端、產生的 C 與 clang/LLVM，編成原生執行檔——沒有 JVM，沒有 bytecode。",
  factBackendLabel: "後端與平台",
  factBackendText:
    "C 後端是預設；LLVM 後端（--backend=llvm）產生程式自己的 LLVM IR 模組，對它降不下去的建構直接指名拒絕，而不是退回 C。Windows x86-64 編得起來也跑得起來：2026-10-20 量 318 支測試程式，302 支在 Wine 下逐位元組相同、11 支因碰到 TLS 無法連結（具名拒絕，沒有 OpenSSL）、4 支因 Windows 沒有 ucontext 而跳過虛擬執行緒、1 支因 NTFS 檔名跳過，0 支不符；Linux arm64 在 qemu 下跑過整套；macOS 只到「編譯並連結」——這裡沒有 macOS，沒有任何程式在它上面跑過。",
  factToolingLabel: "工具鏈",
  factToolingText:
    "格式化（teyru fmt，冪等、保留註解）、語言伺服器（teyru lsp，TY-* 診斷與定義跳轉）、測試執行器（teyru test，@Test／Assert；每個測試的 stdout 被捕捉、逾時指名卡住的測試、`-run`／`-tag` 選取）、原始碼層級的除錯資訊（-g，DWARF 指回 .teyru）與抽樣 CPU profiler（`Profiler`，SIGPROF 抽樣，也可用 `TEYRU_PROFILE` 在啟動時武裝）。CI 在每次 push 與 PR 上跑 build、vet 與整套測試；CC=gcc 那條腿在發行時經 `make ci` 執行。",
  factStdlibLabel: "標準程式庫",
  factStdlibText:
    "以 Teyru 本身撰寫，與每個程式一起編譯與檢查：集合、Gson 形狀的 JSON 綁定、規則表達式（前後視、反向參考、具名群組、佔有量詞、`\\p{...}`）、stream、時間與文字、地區化（每個 locale 的數字、貨幣與日期 pattern 讀自 OpenJDK 21）、舊式 `Date`／`Calendar`／`GregorianCalendar`、`Collator` 與 `BreakIterator`、以 .properties 檔實作的 `ResourceBundle`，以及四個資料格式——CSV、TOML 1.0、XML 1.0 與 YAML 1.2，各自拒絕它沒實作的建構（XML 的 `DOCTYPE` 是防 XXE 的具名拒絕），以及執行器與同步器——`CompletableFuture`、`ReentrantReadWriteLock`、`Exchanger`、`Semaphore`、`CountDownLatch`，全部是監視器而不是 lock-free。",
  factDigestLabel: "摘要與位元組",
  factDigestText:
    "MessageDigest（MD5、SHA-1、SHA-224／256／384／512 與 SHA-3-224／256／384／512）、HMAC（`javax.crypto.Mac`）、系統 CSPRNG（`SecureRandom`）、`Cipher`（AES 的 ECB／CBC／CTR／GCM 與 RSA PKCS#1）、RSA `Signature` 簽章與驗證、`KeyFactory`（X.509／PKCS#8）、X.509 解析、驗證與鏈驗證（`CertificateFactory`／`X509Certificate`，RSA），以及 JKS 與 PKCS12 兩種 `KeyStore`（現代與舊式方案皆可讀、寫出現代形式）、CRC32 與 HexFormat 都在 Teyru 裡實作，不連結 OpenSSL；緩衝與二進位資料流說 Java 的 modified UTF-8，還有一個 Scanner。",
  factZipLabel: "壓縮",
  factZipText:
    "deflate 與 gzip 以 Teyru 撰寫。level 0 的輸出與 zlib 逐位元組相同，兩邊也互通：它解得開 JDK 在 level 0、1、6、9 的輸出，JDK 也解得開它的。誠實的那一半：level 6 大約比 zlib 大 1.5%、慢 2.8 倍（量測）——會去對的人自己也會發現。",
  factZoneLabel: "時區",
  factZoneText:
    "ZoneId、ZoneOffset、ZoneRules 與 ZonedDateTime 以 Teyru 撰寫，讀主機自己的 IANA 資料庫——發行版換上新的時區就自動生效；沒有 tzdata 的主機拿到的是具名拒絕，不是錯誤的偏移。",
  factLombokLabel: "標註",
  factLombokText: "相容 Lombok，在語意分析階段展開成一般的成員。",
  factWebLabel: "Web 框架",
  factWebText:
    "HTTP/1.1 伺服器上的 Spring 形狀容器與 web 層：SpringApplication.run 讀 application.properties，@ConfigurationProperties 綁定設定、@Profile 篩選 bean，還有 @ControllerAdvice、攔截器、靜態檔案與 CORS；路由在編譯期產生。",
  factSessionLabel: "會話",
  factSessionText:
    "Sessions.of(req) 找出請求 cookie 指到的會話；cookie 由伺服器在回應送出前蓋上，所以同一段請求共用一個身分。",
  factValidationLabel: "驗證",
  factValidationText:
    "@NotNull、@Size、@Min、@Max 標在欄位上，由 Validation.check 檢查；綁定出來的物件違反約束時是 400，並指出是哪個欄位。",
  factUploadLabel: "檔案上傳",
  factUploadText:
    "HttpRequest.multipart(name) 取回 multipart 表單裡的那個部分，型別是 MultipartFile：欄位名、原始檔名、Content-Type、內容。",
  factHttpLabel: "HTTP 客戶端",
  factHttpText:
    "Http.get 與 HttpClient 直接送出請求，keep-alive 連線可以接著用；接收迴圈（ServerTask）能跑在自己的執行緒上，所以客戶端與伺服器可以活在同一個程式裡。HTTP/2 是多工的：同一條連線上有好幾條 stream 同時在飛（h2c，或 TLS ALPN `h2`），流量控制以 WINDOW_UPDATE 補回兩個視窗，還有 trailers 與 HPACK。HTTP/3（RFC 9114 框格與 QPACK 跑在 QUIC stream 上，ngtcp2 執行期載入）也是程式庫裡的型別。",
  factWebSocketLabel: "WebSocket",
  factWebSocketText:
    "實作 WebSocketHandler、標上 @WebSocketMapping，就與 controller 一樣被宣告；WebSocketSession 是升級後的那條連線。",
  factThreadsLabel: "執行緒",
  factThreadsText:
    "真正的作業系統執行緒、真正的 synchronized（含方法修飾子）與 Object.wait／notify，加上執行器、latch、原子型別與並行 map——後面這些全部是監視器，不是 lock-free。`ForkJoinPool`（含 `RecursiveTask`／`RecursiveAction`）是真正的執行緒池，join 的工作者會幫著清佇列；它是 per-worker deque：擁有者取尾、空閒者從頭竊取，`parallel()` 的終端操作也走這個池；common pool 大小為 2，cancel 不中斷執行。",
  factJsonLabel: "JSON 綁定",
  factJsonText: "Gson 形狀，綁定在執行期透過反射讀取類別，如 Gson 所為。",
  factGcLabel: "垃圾回收",
  factGcText: "C 執行期的保守式標記清除回收器，沒有任何虛擬機。",
  factCharsetLabel: "字符集",
  factCharsetText:
    "`java.nio.charset.Charset` 與 `StandardCharsets` 涵蓋 JDK 列出的六種編碼——UTF-8、UTF-16、UTF-16BE、UTF-16LE、US-ASCII 與 ISO-8859-1。格式錯誤的輸入依 JDK 解碼器的方式取代；其他字符集名稱一律具名拒絕。",
  factFileLabel: "檔案與通道",
  factFileText:
    "`FileChannel` 是以普通檔案描述子實作的隨機存取檔案（定位讀寫走 pread／pwrite），另外有 heap `ByteBuffer`、非阻斷 socket 與 datagram 通道，以及建在 poll(2) 上的 `Selector`。沒有直接 buffer 或記憶體映射。檔案鎖是真的 advisory flock（`FileLock`，無論具名的範圍是什麼都鎖整個檔案）：另一個程序持有時 `tryLock` 回 null。非同步 channel（`AsynchronousFileChannel`／`AsynchronousSocketChannel`）也在，handler 跑在 pool 執行緒上。",
  factSseLabel: "伺服器送出事件",
  factSseText:
    "`EventSource` 客戶端在事件的空白行到達時就交付該事件，chunked 框格一次讀一個 chunk。它不會自己重連：`retry:` 會被解析並帶著，重連是呼叫者的迴圈。伺服器那一半（`SseServer`／`SseServerConnection`）一次寫給一條連線。",
  factSqlLabel: "JDBC 與 SQLite",
  factSqlText:
    "`DriverManager.getConnection(\"jdbc:sqlite:<path>\")` 開啟 SQLite——檔案路徑或 `:memory:`——並提供 `Connection`、`Statement`、`PreparedStatement` 與 `ResultSet`，交易直通 SQLite 的 BEGIN／COMMIT／ROLLBACK。其上有界連線池（`SimplePool`）、版本化 migration（`Migrator`）與小型標註 ORM（`@Table`／`@Id`／`@Column`——依 id 新增、更新、刪除，依 id／全部查詢，參數只用綁定的）。只接受 `jdbc:sqlite:` URL；程式庫在執行期載入，缺少 libsqlite3 的地方（或 Windows）拿到的是具名 `SQLException`，不是一個默默的空資料庫。",
  factTraceLabel: "堆疊追蹤",
  factTraceText:
    "`Throwable.getStackTrace()` 與 `printStackTrace()` 列出每幀的類別與方法，來自 C 呼叫堆疊。在 `-g` 建構裡，產生的 C 的 #line 區域讓每幀對回真的 .teyru 檔案與行號；沒有除錯資訊時每幀印成 `(Native Method)`，`getLineNumber()` 回 -2。",
  footerDocs: "文件",
  footerGithub: "GitHub",
  themeLabel: "切換淺色與深色主題",
  langLabel: "語言",
};

const zhCN: Messages = {
  description:
    "Teyru 是一门 Java 形状的编程语言，直接编译成原生可执行文件：.teyru 源码经由 Go 编译器与 C 交给 clang/LLVM。没有 JVM，没有字节码。",
  tagline: "Java 形状的语言，直接编译成原生可执行文件。没有 JVM，没有字节码。",
  docsCta: "阅读文档",
  installLabel: "安装编译器",
  requiresNote: "需要 Go，以及 clang 或 gcc。",
  copy: "复制",
  copied: "已复制",
  factsTitle: "它是什么",
  factNativeLabel: "原生可执行文件",
  factNativeText: "经由 Go 前端、生成的 C 与 clang/LLVM，编译成原生可执行文件——没有 JVM，没有字节码。",
  factBackendLabel: "后端与平台",
  factBackendText:
    "C 后端是默认；LLVM 后端（--backend=llvm）生成程序自己的 LLVM IR 模块，对它降不下去的构造直接指名拒绝，而不是退回 C。Windows x86-64 编得起来也跑得起来：2026-10-20 测 318 支测试程序，302 支在 Wine 下逐字节相同、11 支因碰到 TLS 无法链接（具名拒绝，没有 OpenSSL）、4 支因 Windows 没有 ucontext 而跳过虚拟线程、1 支因 NTFS 文件名跳过，0 支不符；Linux arm64 在 qemu 下跑过整套；macOS 只到「编译并链接」——这里没有 macOS，没有任何程序在它上面跑过。",
  factToolingLabel: "工具链",
  factToolingText:
    "格式化（teyru fmt，幂等、保留注释）、语言服务器（teyru lsp，TY-* 诊断与定义跳转）、测试运行器（teyru test，@Test／Assert；每个测试的 stdout 被捕捉、超时指名卡住的测试、`-run`／`-tag` 选取）、源码级调试信息（-g，DWARF 指回 .teyru）与抽样 CPU profiler（`Profiler`，SIGPROF 抽样，也可用 `TEYRU_PROFILE` 在启动时武装）。CI 在每次推送与 PR 上运行 build、vet 与整套测试；CC=gcc 那条腿在发行时经 `make ci` 执行。",
  factStdlibLabel: "标准库",
  factStdlibText:
    "用 Teyru 本身编写，与每个程序一起编译与检查：集合、Gson 形状的 JSON 绑定、正则表达式（环视、反向引用、具名组、占有量词、`\\p{...}`）、stream、时间与文本、地区化（每个 locale 的数字、货币与日期 pattern 读自 OpenJDK 21）、旧式 `Date`／`Calendar`／`GregorianCalendar`、`Collator` 与 `BreakIterator`、以 .properties 文件实现的 `ResourceBundle`，以及四个数据格式——CSV、TOML 1.0、XML 1.0 与 YAML 1.2，各自拒绝它没实现的构造（XML 的 `DOCTYPE` 是防 XXE 的具名拒绝），以及执行器与同步器——`CompletableFuture`、`ReentrantReadWriteLock`、`Exchanger`、`Semaphore`、`CountDownLatch`，全部是监视器而不是 lock-free。",
  factDigestLabel: "摘要与字节",
  factDigestText:
    "MessageDigest（MD5、SHA-1、SHA-224／256／384／512 与 SHA-3-224／256／384／512）、HMAC（`javax.crypto.Mac`）、系统 CSPRNG（`SecureRandom`）、`Cipher`（AES 的 ECB／CBC／CTR／GCM 与 RSA PKCS#1）、RSA `Signature` 签章与验证、`KeyFactory`（X.509／PKCS#8）、X.509 解析、验证与链验证（`CertificateFactory`／`X509Certificate`，RSA），以及 JKS 与 PKCS12 两种 `KeyStore`（现代与旧式方案皆可读、写出现代形式）、CRC32 与 HexFormat 都在 Teyru 里实现，不链接 OpenSSL；缓冲与二进制数据流说 Java 的 modified UTF-8，还有一个 Scanner。",
  factZipLabel: "压缩",
  factZipText:
    "deflate 与 gzip 以 Teyru 编写。level 0 的输出与 zlib 逐字节相同，两边也互通：它解得开 JDK 在 level 0、1、6、9 的输出，JDK 也解得开它的。诚实的那一半：level 6 大约比 zlib 大 1.5%、慢 2.8 倍（测量）——会去对的人自己也会发现。",
  factZoneLabel: "时区",
  factZoneText:
    "ZoneId、ZoneOffset、ZoneRules 与 ZonedDateTime 以 Teyru 编写，读主机自己的 IANA 数据库——发行版换上新的时区就自动生效；没有 tzdata 的主机拿到的是具名拒绝，不是错误的偏移。",
  factLombokLabel: "注解",
  factLombokText: "兼容 Lombok，在语义分析阶段展开成普通的成员。",
  factWebLabel: "Web 框架",
  factWebText:
    "HTTP/1.1 服务器上的 Spring 形状容器与 web 层：SpringApplication.run 读 application.properties，@ConfigurationProperties 绑定配置、@Profile 筛选 bean，还有 @ControllerAdvice、拦截器、静态文件与 CORS；路由在编译期生成。",
  factSessionLabel: "会话",
  factSessionText:
    "Sessions.of(req) 找出请求 cookie 指到的会话；cookie 由服务器在响应送出前盖上，所以同一段请求共用一个身份。",
  factValidationLabel: "验证",
  factValidationText:
    "@NotNull、@Size、@Min、@Max 标在字段上，由 Validation.check 检查；绑定出来的对象违反约束时是 400，并指出是哪个字段。",
  factUploadLabel: "文件上传",
  factUploadText:
    "HttpRequest.multipart(name) 取回 multipart 表单里的那个部分，类型是 MultipartFile：字段名、原始文件名、Content-Type、内容。",
  factHttpLabel: "HTTP 客户端",
  factHttpText:
    "Http.get 与 HttpClient 直接发出请求，keep-alive 连接可以接着用；接收循环（ServerTask）能跑在自己的线程上，所以客户端与服务器可以活在同一个程序里。HTTP/2 是多路复用的：同一条连接上有好几条 stream 同时在飞（h2c，或 TLS ALPN `h2`），流控用 WINDOW_UPDATE 补回两个窗口，还有 trailers 与 HPACK。HTTP/3（RFC 9114 帧与 QPACK 跑在 QUIC stream 上，ngtcp2 运行时加载）也一样是库里的类型。",
  factWebSocketLabel: "WebSocket",
  factWebSocketText:
    "实现 WebSocketHandler、标上 @WebSocketMapping，就和 controller 一样被声明；WebSocketSession 是升级后的那条连接。",
  factThreadsLabel: "线程",
  factThreadsText:
    "真正的操作系统线程、真正的 synchronized（含方法修饰符）与 Object.wait／notify，加上执行器、latch、原子类型与并发 map——后面这些全部是监视器，不是 lock-free。`ForkJoinPool`（含 `RecursiveTask`／`RecursiveAction`）是真正的工作池，join 的工作者会帮忙清队列；它是 per-worker deque：拥有者取尾、空闲者从头窃取，`parallel()` 的终端操作也走这个池；common pool 大小为 2，cancel 不中断执行。",
  factJsonLabel: "JSON 绑定",
  factJsonText: "Gson 形状，绑定在运行期通过反射读取类，如 Gson 所为。",
  factGcLabel: "垃圾回收",
  factGcText: "C 运行时的保守式标记清除回收器，没有任何虚拟机。",
  factCharsetLabel: "字符集",
  factCharsetText:
    "`java.nio.charset.Charset` 与 `StandardCharsets` 涵盖 JDK 列出的六种编码——UTF-8、UTF-16、UTF-16BE、UTF-16LE、US-ASCII 与 ISO-8859-1。格式错误的输入按 JDK 解码器的方式替换；其他字符集名称一律具名拒绝。",
  factFileLabel: "文件与通道",
  factFileText:
    "`FileChannel` 是以普通文件描述符实现随机访问文件（定位读写走 pread／pwrite），另外还有 heap `ByteBuffer`、非阻塞 socket 与 datagram 通道，以及建在 poll(2) 上的 `Selector`。没有直接 buffer 或内存映射。文件锁是真的 advisory flock（`FileLock`，无论具名的范围是什么都锁整个文件）：另一个进程持有时 `tryLock` 回 null。异步 channel（`AsynchronousFileChannel`／`AsynchronousSocketChannel`）也在，handler 跑在 pool 线程上。",
  factSseLabel: "服务器送出事件",
  factSseText:
    "`EventSource` 客户端在事件的空行到达时就交付该事件，chunked 框架一次读一个 chunk。它不会自己重连：`retry:` 会被解析并带着，重连是调用者的循环。服务器那一半（`SseServer`／`SseServerConnection`）一次写给一条连接。",
  factSqlLabel: "JDBC 与 SQLite",
  factSqlText:
    "`DriverManager.getConnection(\"jdbc:sqlite:<path>\")` 打开 SQLite——文件路径或 `:memory:`——并提供 `Connection`、`Statement`、`PreparedStatement` 与 `ResultSet`，事务直通 SQLite 的 BEGIN／COMMIT／ROLLBACK。其上有界连接池（`SimplePool`）、版本化 migration（`Migrator`）与小型注解 ORM（`@Table`／`@Id`／`@Column`——按 id 新增、更新、删除，按 id／全部查询，参数只用绑定的）。只接受 `jdbc:sqlite:` URL；库在运行期加载，缺少 libsqlite3 的地方（或 Windows）拿到的是具名 `SQLException`，不是一个默默的空数据库。",
  factTraceLabel: "堆栈跟踪",
  factTraceText:
    "`Throwable.getStackTrace()` 与 `printStackTrace()` 列出每帧的类与方法，来自 C 调用栈。在 `-g` 构建里，生成的 C 的 #line 区域让每帧对回真的 .teyru 文件与行号；没有调试信息时每帧印成 `(Native Method)`，`getLineNumber()` 回 -2。",
  footerDocs: "文档",
  footerGithub: "GitHub",
  themeLabel: "切换浅色与深色主题",
  langLabel: "语言",
};

const en: Messages = {
  description:
    "Teyru is a language in the shape of Java that compiles straight to a native executable. No JVM, no bytecode.",
  tagline: "A Java-shaped language that compiles to a native binary. No JVM, no bytecode.",
  docsCta: "Read the documentation",
  installLabel: "Install the compiler",
  requiresNote: "Requires Go and clang or gcc.",
  copy: "Copy",
  copied: "Copied",
  factsTitle: "What it is",
  factNativeLabel: "Native binary",
  factNativeText:
    "Compiled through a Go front end, generated C and clang/LLVM into a native executable — no JVM, no bytecode.",
  factBackendLabel: "Back ends and platforms",
  factBackendText:
    "The C back end is the default; the LLVM back end (--backend=llvm) emits the program's own module and names what it cannot lower instead of falling back. Windows x86-64 builds and runs — of 318 test programs measured 2026-10-20, 302 are byte-identical under Wine, 11 cannot be linked for reaching TLS (refused by name, no OpenSSL), 4 skip because Windows has no ucontext for virtual threads and 1 skips for an NTFS file name, with 0 mismatches; Linux arm64 has run the whole suite under qemu; macOS only reaches \"compile and link\" — there is no macOS here and nothing has run on it.",
  factToolingLabel: "Tooling",
  factToolingText:
    "A formatter (teyru fmt — idempotent, comments preserved), a language server (teyru lsp — TY-* diagnostics and go-to-definition), a test runner (teyru test — @Test/Assert, per-test stdout capture, a timeout that names the hung test, `-run`/`-tag` selection), source-level debug information (-g — DWARF points back at the .teyru) and a sampling CPU profiler (`Profiler` — SIGPROF sampling, also armed at startup by `TEYRU_PROFILE`). CI runs build, vet and the whole suite on every push and pull request; the CC=gcc leg runs in `make ci` at release time.",
  factStdlibLabel: "Standard library",
  factStdlibText:
    "Written in Teyru itself — collections, Gson-shaped JSON, regular expressions (lookaround, backreferences, named groups, possessive quantifiers, `\\p{...}`), streams, time and text, locales (each locale's number, currency and date patterns read out of OpenJDK 21), legacy `Date`/`Calendar`/`GregorianCalendar`, `Collator` and `BreakIterator`, `ResourceBundle` over .properties files, and four data formats: CSV, TOML 1.0, XML 1.0 and YAML 1.2, each refusing what it does not implement (XML's `DOCTYPE` is a named refusal that closes the XXE hole), and executors and synchronizers — `CompletableFuture`, `ReentrantReadWriteLock`, `Exchanger`, `Semaphore`, `CountDownLatch`, all monitors rather than lock-free — compiled and checked together with every program.",
  factDigestLabel: "Digests and bytes",
  factDigestText:
    "MessageDigest (MD5, SHA-1, SHA-224/256/384/512 and SHA-3-224/256/384/512), HMAC (`javax.crypto.Mac`), the system CSPRNG (`SecureRandom`), `Cipher` (AES in ECB/CBC/CTR/GCM and RSA PKCS#1), RSA `Signature` signing and verification, `KeyFactory` (X.509/PKCS#8), X.509 parsing, verification and chain validation (`CertificateFactory`/`X509Certificate`, RSA) and a `KeyStore` in both JKS and PKCS12 (modern and legacy schemes read, modern form written), CRC32 and HexFormat are implemented in Teyru with no OpenSSL linked; the buffered and binary streams speak Java's modified UTF-8, and there is a Scanner too.",
  factZipLabel: "Compression",
  factZipText:
    "Deflate and gzip are written in Teyru. Level 0 output is byte-identical to zlib's, and the two inter-operate both ways: it decodes the JDK's output at levels 0, 1, 6 and 9, and the JDK decodes its. The honest half: at level 6 it is about 1.5% larger and about 2.8x slower than zlib (measured) — anyone who checks will find that anyway.",
  factZoneLabel: "Time zones",
  factZoneText:
    "ZoneId, ZoneOffset, ZoneRules and ZonedDateTime are written in Teyru over the host's own IANA database — a distribution that ships a new zone gets it for free, and a host with no tzdata gets a named refusal instead of a wrong offset.",
  factLombokLabel: "Annotations",
  factLombokText: "Lombok-compatible, expanded into ordinary members during semantic analysis.",
  factWebLabel: "Web framework",
  factWebText:
    "A Spring-shaped container and web layer over an HTTP/1.1 server: SpringApplication.run reads application.properties, @ConfigurationProperties binds it, @Profile picks beans, and advice, interceptors, static files and CORS are all there — with the routes compiled.",
  factSessionLabel: "Sessions",
  factSessionText:
    "Sessions.of(req) finds the session a request's cookie names, and the server stamps that cookie on the answer on the way out, so a run of requests has one identity.",
  factValidationLabel: "Validation",
  factValidationText:
    "@NotNull, @Size, @Min and @Max on a field, checked by Validation.check; a bound body that breaks one is a 400 that says which field.",
  factUploadLabel: "Uploads",
  factUploadText:
    "HttpRequest.multipart(name) hands back the part a multipart form sent, as a MultipartFile: field name, original filename, content type, bytes.",
  factHttpLabel: "HTTP client",
  factHttpText:
    "Http.get and HttpClient send real requests and reuse a keep-alive connection, and the accept loop (ServerTask) runs on a thread — a client and a server in one program. HTTP/2 is multiplexed: several streams in flight on one connection (h2c, or TLS ALPN `h2`), flow control replenishing both windows with WINDOW_UPDATE, trailers and HPACK. HTTP/3 (RFC 9114 framing and QPACK over QUIC streams, ngtcp2 loaded at run time) is a library type too.",
  factWebSocketLabel: "WebSocket",
  factWebSocketText:
    "Implement WebSocketHandler and mark it @WebSocketMapping to have it declared like a controller; WebSocketSession is the connection after the upgrade.",
  factThreadsLabel: "Threads",
  factThreadsText:
    "Real operating system threads, real synchronized (the method modifier too) and Object.wait/notify, plus executors, latches, atomics and a concurrent map — those last ones are monitors, not lock-free. `ForkJoinPool` with `RecursiveTask`/`RecursiveAction` is a real pool whose joining workers help drain the queue; it has per-worker deques (the owner takes the tail, thieves take the head), `parallel()` terminal operations run on it too, the common pool is sized 2, and cancel never interrupts.",
  factJsonLabel: "JSON binding",
  factJsonText: "Gson-shaped, with the binding reading the class at run time via reflection, as Gson does.",
  factGcLabel: "Garbage collector",
  factGcText: "A C runtime with a conservative mark-and-sweep collector and no virtual machine.",
  factCharsetLabel: "Charsets",
  factCharsetText:
    "`java.nio.charset.Charset` and `StandardCharsets` cover the six encodings the JDK names — UTF-8, UTF-16, UTF-16BE, UTF-16LE, US-ASCII and ISO-8859-1. Malformed input is replaced as the JDK's decoders replace it; any other charset name is refused by name.",
  factFileLabel: "Files and channels",
  factFileText:
    "`FileChannel` is a random-access file over a plain descriptor (positioned reads and writes go through pread/pwrite), alongside heap `ByteBuffer`s, non-blocking socket and datagram channels and a `Selector` on poll(2). No direct buffers or memory mapping. File locking is real advisory flock (`FileLock`, whole-file whatever range is named): `tryLock` answers null while another process holds it. Asynchronous channels (`AsynchronousFileChannel`/`AsynchronousSocketChannel`) are present too, handlers running on pool threads.",
  factSseLabel: "Server-sent events",
  factSseText:
    "An `EventSource` client delivers each SSE event as its blank line arrives, chunked framing read a chunk at a time. It does not reconnect on its own: `retry:` is parsed and carried, and reconnecting is the caller's loop. The server half (`SseServer`/`SseServerConnection`) writes events to one connection at a time.",
  factSqlLabel: "JDBC and SQLite",
  factSqlText:
    "`DriverManager.getConnection(\"jdbc:sqlite:<path>\")` opens SQLite — a file path or `:memory:` — with `Connection`, `Statement`, `PreparedStatement` and `ResultSet`, transactions passed through to SQLite's BEGIN/COMMIT/ROLLBACK. On top sit a bounded connection pool (`SimplePool`), versioned migrations (`Migrator`) and a small annotation ORM (`@Table`/`@Id`/`@Column` — insert, update and delete by id, find by id/all, bound parameters only). Only `jdbc:sqlite:` URLs are accepted, and the library is loaded at run time: where libsqlite3 is absent (or on Windows) the answer is a named `SQLException`, not a silent empty database.",
  factTraceLabel: "Stack traces",
  factTraceText:
    "`Throwable.getStackTrace()` and `printStackTrace()` name the class and method of each frame, recovered from the C call stack. In `-g` builds the generated C's #line regions resolve each frame to the real .teyru file and line; without debug information frames print as `(Native Method)` and `getLineNumber()` answers -2.",
  footerDocs: "Documentation",
  footerGithub: "GitHub",
  themeLabel: "Switch between the light and dark theme",
  langLabel: "Language",
};

export const MESSAGES: Readonly<Record<Lang, Messages>> = {
  "zh-TW": zhTW,
  "zh-CN": zhCN,
  en,
};

export const MESSAGE_KEYS: readonly MessageKey[] = Object.keys(en) as MessageKey[];

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

export function isMessageKey(value: string): value is MessageKey {
  return (MESSAGE_KEYS as readonly string[]).includes(value);
}

const STORAGE_KEY = "teyru:lang";

export function storedLang(): Lang | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value !== null && isLang(value) ? value : null;
  } catch (error) {
    return null;
  }
}

export function persistLang(lang: Lang): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch (error) {
    // Storage disabled: the choice simply does not survive the visit.
  }
}

/**
 * Picks a locale from an Accept-Language-shaped preference list, in order.
 * Traditional Chinese wins for a bare `zh` because it is the source language.
 */
export function detectLang(languages: readonly string[]): Lang {
  let sawBareChinese = false;
  for (const raw of languages) {
    const tag = raw.toLowerCase();
    if (tag === "zh" || tag.startsWith("zh-")) {
      if (/(hant|-tw|-hk|-mo)/.test(tag)) {
        return "zh-TW";
      }
      if (/(hans|-cn|-sg)/.test(tag)) {
        return "zh-CN";
      }
      sawBareChinese = true;
      continue;
    }
    if (tag === "en" || tag.startsWith("en-")) {
      return "en";
    }
  }
  return sawBareChinese ? "zh-TW" : "en";
}
