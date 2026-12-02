   // --- 1. 数据层 ---
        const books = [
            {id: 1, title: "诡秘之主", author: "爱潜水的乌贼", category: "玄幻", cover: "🃏", bg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", desc: "蒸汽与机械的浪潮中，谁能触及非凡？历史和黑暗的迷雾里，又是谁在耳语？我从诡秘中醒来，睁眼看见这个世界：枪械，大炮，巨舰，飞空艇，差分机；魔药，占卜，诅咒，倒吊人，封印物……光明依旧照耀，神秘从未远离。", tags: ["克苏鲁", "蒸汽朋克"], content: "痛！\n\n好痛！\n\n周明瑞猛地坐起，大口的喘着粗气，他感觉自己的脑袋快要炸开了，脑子里似乎多出了许多原本不属于他的记忆。\n\n“这是哪？”\n\n他环顾四周，发现自己正躺在一张低矮的床上，周围是暗黄色的木质地板，以及墙角的煤气灯。"},
            {id: 2, title: "大奉打更人", author: "卖报小郎君", category: "仙侠", cover: "🗡️", bg: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)", desc: "这个世界，有儒；有道；有佛；有妖；有术士。警校毕业的许七安幽幽醒来，发现自己身处牢狱之中，三日后流放边陲……", tags: ["仙侠", "探案"], content: "许七安醒来的时候，只觉得浑身酸痛。\n\n他发现自己躺在一间阴暗潮湿的牢房里，墙角有老鼠在吱吱作响。\n\n他长叹了一口气，知道自己穿越了。原主是个税银案的倒霉蛋，三天后就要问斩。"},
            {id: 3, title: "深空彼岸", author: "辰东", category: "科幻", cover: "🪐", bg: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)", desc: "浩瀚的宇宙中，一片星系的生灭，也不过是刹那的斑驳流光。仰望星空，总有种结局已注定的伤感...", tags: ["科幻", "星空"], content: "王煊站在阳台上，看着夜空。\n\n大城市霓虹闪烁，天空却灰蒙蒙的，很难看到星星。但他知道，在那片深邃的黑暗之后，有着更加璀璨的星空。"},
            {id: 4, title: "夜的命名术", author: "会说话的肘子", category: "都市", cover: "🌃", bg: "linear-gradient(135deg, #141E30 0%, #243B55 100%)", desc: "在那座名为辛巴达的城市里，有着人类最古老的秘密。主角带着一身谜团归来，却发现世界已经变得截然不同。", tags: ["都市", "异能"], content: "庆尘在深夜的街头狂奔。\n\n他的身后，几只黑影正在紧追不舍。风在他耳边呼啸，但他知道，自己绝不能停下。"},
            {id: 5, title: "偏偏宠爱", author: "藤萝为枝", category: "言情", cover: "🌸", bg: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)", desc: "重生回十七岁，她决定远离那个偏执的少年。可是为什么，这一世的他，眼底的疯狂更甚从前？", tags: ["言情", "重生"], content: "林初夏睁开眼，回到了十七岁的夏天。\n\n蝉鸣声震耳欲聋，她看着窗外穿着白衬衫的少年，眼泪夺眶而出。"},
            {id: 6, title: "鬼吹灯", author: "霸唱天下", category: "悬疑", cover: "🕯️", bg: "linear-gradient(135deg, #232526 0%, #414345 100%)", desc: "远古的文明，失落的宝藏，神秘的古墓。胡八一带着祖传的《十六字阴阳风水秘术》，踏上了寻找精绝古城的征程。", tags: ["悬疑", "盗墓"], content: "胡八一摸了摸脖子上的摸金符，深吸了一口气。\n\n前方的墓道深不见底，黑暗中仿佛有着某种未知的恐怖在蛰伏。"}
        ];

        let currentBook = null;
        let shelfIds = JSON.parse(localStorage.getItem('potato_shelf')) || [];
        let isLogin = localStorage.getItem('potato_login') === 'true';
        let isManaging = false;
        let currentCategory = "为你推荐"; // 当前分类

        // --- 2. 路由与页面切换 ---
        function switchPage(pageId) {
            // 隐藏所有视图
            document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
            // 隐藏阅读器
            document.getElementById('view-reader').classList.remove('active');

            // 显示目标视图
            document.getElementById('view-' + pageId).classList.add('active');

            // 侧边栏高亮切换 (详情页不亮起)
            document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
            if (pageId !== 'detail') {
                document.getElementById('nav-' + pageId).classList.add('active');
            }

            // 数据渲染
            if (pageId === 'home') renderHomeGrid();
            if (pageId === 'shelf') renderShelfGrid();
            if (pageId === 'profile') renderProfile();
        }

        // --- 3. 渲染逻辑 ---

        // 渲染首页网格
        function renderHomeGrid() {
            const grid = document.getElementById('book-grid-list');
            document.getElementById('page-title-text').innerText = currentCategory === '为你推荐' ? '为你推荐' : currentCategory + '小说';

            let filterBooks = books;
            if (currentCategory !== '为你推荐') {
                filterBooks = books.filter(b => b.category === currentCategory);
            }

            if (filterBooks.length === 0) {
                grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;"><div>📭</div>该分类下暂无书籍</div>`;
                return;
            }

            grid.innerHTML = filterBooks.map(book => `
      <div class="book-card" onclick="loadDetail(${book.id})">
        <div class="book-cover" style="background: ${book.bg}">${book.cover}</div>
        <div class="book-info">
          <div>
            <div class="book-title" title="${book.title}">${book.title}</div>
            <div class="book-author">${book.author}</div>
            <div class="book-desc">${book.desc}</div>
          </div>
          <div class="book-tags">${book.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
      </div>
    `).join('');
        }

        // 搜索功能
        function handleSearch() {
            const keyword = document.getElementById('searchInput').value.trim().toLowerCase();
            if (!keyword) {
                renderHomeGrid(); // 清空搜索还原首页
                return;
            }
            // 切换到首页视图展示搜索结果
            switchPage('home');
            currentCategory = "为你推荐";
            document.getElementById('page-title-text').innerText = `搜索 "${keyword}" 的结果`;

            const results = books.filter(b => b.title.toLowerCase().includes(keyword) || b.author.toLowerCase().includes(keyword));
            const grid = document.getElementById('book-grid-list');

            if (results.length === 0) {
                grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;"><div>🔎</div>没有找到相关书籍</div>`;
                return;
            }

            grid.innerHTML = results.map(book => `
      <div class="book-card" onclick="loadDetail(${book.id})">
        <div class="book-cover" style="background: ${book.bg}">${book.cover}</div>
        <div class="book-info">
          <div>
            <div class="book-title" title="${book.title}">${book.title}</div>
            <div class="book-author">${book.author}</div>
            <div class="book-desc">${book.desc}</div>
          </div>
          <div class="book-tags">${book.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
      </div>
    `).join('');
        }

        // 渲染书架
        function renderShelfGrid() {
            const shelfBooks = books.filter(b => shelfIds.includes(b.id));
            const grid = document.getElementById('shelf-grid-list');
            grid.className = isManaging ? 'book-grid managing' : 'book-grid';

            if (shelfBooks.length === 0) {
                grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;"><div>📚</div>书架空空如也，快去添加吧</div>`;
                if (isManaging) toggleManage();
                return;
            }

            grid.innerHTML = shelfBooks.map(book => `
      <div class="book-card" onclick="${isManaging ? '' : 'loadDetail(' + book.id + ')'}">
        <button class="btn-delete-sm" onclick="removeFromShelf(${book.id}, event)">移除</button>
        <div class="book-cover" style="background: ${book.bg}">${book.cover}</div>
        <div class="book-info">
          <div>
            <div class="book-title" title="${book.title}">${book.title}</div>
            <div class="book-author">${book.author}</div>
            <div class="book-desc">${book.desc}</div>
          </div>
          <div class="book-tags">${book.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
      </div>
    `).join('');
        }

        // 书架管理
        function toggleManage() {
            isManaging = !isManaging;
            document.getElementById('manage-btn').innerText = isManaging ? "完成" : "管理";
            renderShelfGrid();
        }

        function removeFromShelf(id, e) {
            e.stopPropagation();
            shelfIds = shelfIds.filter(sid => sid !== id);
            localStorage.setItem('potato_shelf', JSON.stringify(shelfIds));
            showToast("已移出书架");
            renderShelfGrid();
        }

        // 渲染个人信息
        function renderProfile() {
            document.getElementById('profile-name').innerText = isLogin ? "土豆读者_9527" : "未登录用户";
            document.getElementById('login-btn').innerText = isLogin ? "退出登录" : "立即登录";
            document.getElementById('header-user-name').innerText = isLogin ? "土豆读者_9527" : "未登录";
        }

        function toggleLogin() {
            isLogin = !isLogin;
            localStorage.setItem('potato_login', isLogin);
            renderProfile();
            showToast(isLogin ? "登录成功" : "已退出登录");
        }

        // --- 4. 详情与阅读 ---
        function loadDetail(id) {
            currentBook = books.find(b => b.id === id);
            document.getElementById('detail-title').innerText = currentBook.title;
            document.getElementById('detail-author').innerText = `作者：${currentBook.author}`;
            document.getElementById('detail-category').innerText = `分类：${currentBook.category}`;
            document.getElementById('detail-desc').innerText = currentBook.desc;
            document.getElementById('detail-cover').innerText = currentBook.cover;
            document.getElementById('detail-cover').style.background = currentBook.bg;

            updateShelfBtnState();
            switchPage('detail');
        }

        function toggleShelf() {
            if (!isLogin) {showToast("请先在右上角登录"); return;}

            const index = shelfIds.indexOf(currentBook.id);
            if (index > -1) {
                shelfIds.splice(index, 1);
                showToast("已移出书架");
            } else {
                shelfIds.push(currentBook.id);
                showToast("已加入书架");
            }
            localStorage.setItem('potato_shelf', JSON.stringify(shelfIds));
            updateShelfBtnState();
        }

        function updateShelfBtnState() {
            const btn = document.getElementById('add-shelf-btn');
            if (shelfIds.includes(currentBook.id)) {
                btn.innerText = "已在书架";
                btn.classList.add('added');
            } else {
                btn.innerText = "加入书架";
                btn.classList.remove('added');
            }
        }

        // --- 5. 沉浸式阅读器 ---
        function openReader() {
            document.getElementById('reader-title').innerText = `${currentBook.title} · 第一章`;
            document.getElementById('reader-content').innerText = currentBook.content;
            document.getElementById('settings-panel').classList.remove('show');

            // 全屏显示阅读器
            document.getElementById('view-reader').classList.add('active');
            document.querySelector('.reader-content-area').scrollTop = 0; // 回到顶部
        }

        function closeReader() {
            document.getElementById('view-reader').classList.remove('active');
        }

        function toggleSettings() {
            document.getElementById('settings-panel').classList.toggle('show');
        }

        function changeFontSize(size) {
            document.getElementById('reader-content').style.fontSize = size + 'px';
        }

        function changeBg(bg, color, btn) {
            document.documentElement.style.setProperty('--reader-bg', bg);
            document.documentElement.style.setProperty('--reader-text', color);
            document.querySelectorAll('.bg-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }

        // --- 6. 通用工具 ---
        let toastTimer;
        function showToast(msg) {
            const toast = document.getElementById('toast');
            toast.innerText = msg;
            toast.classList.add('show');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {toast.classList.remove('show');}, 2000);
        }

        // 初始化
        renderHomeGrid();
        renderProfile();