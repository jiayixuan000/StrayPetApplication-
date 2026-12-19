if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface MineContent_Params {
    nickname?: string;
    role?: number;
}
import router from "@ohos:router";
export class MineContent extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__nickname = new ObservedPropertySimplePU(AppStorage.get<string>('nickname') ?? '', this, "nickname");
        this.__role = new ObservedPropertySimplePU(AppStorage.get<number>('role') ?? 0, this, "role");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: MineContent_Params) {
        if (params.nickname !== undefined) {
            this.nickname = params.nickname;
        }
        if (params.role !== undefined) {
            this.role = params.role;
        }
    }
    updateStateVars(params: MineContent_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__nickname.purgeDependencyOnElmtId(rmElmtId);
        this.__role.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__nickname.aboutToBeDeleted();
        this.__role.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __nickname: ObservedPropertySimplePU<string>;
    get nickname() {
        return this.__nickname.get();
    }
    set nickname(newValue: string) {
        this.__nickname.set(newValue);
    }
    private __role: ObservedPropertySimplePU<number>;
    get role() {
        return this.__role.get();
    }
    set role(newValue: number) {
        this.__role.set(newValue);
    }
    roleText(): string {
        if (this.role === 2)
            return '管理员';
        if (this.role === 1)
            return '志愿者';
        return '普通学生';
    }
    logout(): void {
        AppStorage.setOrCreate('token', '');
        AppStorage.setOrCreate('userId', 0);
        AppStorage.setOrCreate('nickname', '');
        AppStorage.setOrCreate('role', 0);
        router.replaceUrl({ url: 'pages/LoginPage' });
    }
    menuItem(label: string, page: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(25:5)", "entry");
            Row.width('92%');
            Row.height(50);
            Row.padding({ left: 16, right: 16 });
            Row.backgroundColor(Color.White);
            Row.borderRadius(8);
            Row.margin({ bottom: 8 });
            Row.onClick(() => { router.pushUrl({ url: page }); });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(26:7)", "entry");
            Text.fontSize(15);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(27:7)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('>');
            Text.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(28:7)", "entry");
            Text.fontColor('#c0c0c0');
        }, Text);
        Text.pop();
        Row.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(37:5)", "entry");
            Scroll.width('100%');
            Scroll.height('100%');
            Scroll.backgroundColor('#f5f7fb');
            Scroll.scrollBar(BarState.Off);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(38:7)", "entry");
            Column.width('100%');
            Column.alignItems(HorizontalAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 个人信息头部
            Column.create({ space: 6 });
            Column.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(40:9)", "entry");
            // 个人信息头部
            Column.width('100%');
            // 个人信息头部
            Column.padding({ top: 28, bottom: 20 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777217, "type": 20000, params: [], "bundleName": "com.example.straypet", "moduleName": "entry" });
            Image.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(41:11)", "entry");
            Image.width(70);
            Image.height(70);
            Image.borderRadius(35);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.nickname === '' ? '未登录' : this.nickname);
            Text.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(42:11)", "entry");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.roleText());
            Text.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(43:11)", "entry");
            Text.fontSize(13);
            Text.fontColor('#5a7bd6');
        }, Text);
        Text.pop();
        // 个人信息头部
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(47:9)", "entry");
            Column.width('92%');
        }, Column);
        this.menuItem.bind(this)('我的领养申请', 'pages/MyAdoptionsPage');
        this.menuItem.bind(this)('我的上报记录', 'pages/ReportListPage');
        this.menuItem.bind(this)('我的收藏', 'pages/FavoritePage');
        this.menuItem.bind(this)('养宠科普', 'pages/KnowledgePage');
        this.menuItem.bind(this)('个人信息修改', 'pages/ProfileEditPage');
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 志愿者 / 管理员入口
            if (this.role === 1 || this.role === 2) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('志愿工作');
                        Text.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(57:11)", "entry");
                        Text.fontSize(15);
                        Text.fontWeight(FontWeight.Bold);
                        Text.width('92%');
                        Text.textAlign(TextAlign.Start);
                        Text.padding({ top: 12, bottom: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(59:11)", "entry");
                        Column.width('92%');
                    }, Column);
                    this.menuItem.bind(this)('流浪上报救助', 'pages/VolunteerReportPage');
                    this.menuItem.bind(this)('领养申请审核', 'pages/VolunteerAdoptionPage');
                    this.menuItem.bind(this)('动物档案管理', 'pages/VolunteerAnimalPage');
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.role === 2) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('管理功能');
                        Text.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(67:11)", "entry");
                        Text.fontSize(15);
                        Text.fontWeight(FontWeight.Bold);
                        Text.width('100%');
                        Text.textAlign(TextAlign.Start);
                        Text.padding({ top: 12, bottom: 8 });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(69:11)", "entry");
                        Column.width('92%');
                    }, Column);
                    this.menuItem.bind(this)('用户管理', 'pages/AdminUserPage');
                    this.menuItem.bind(this)('动物档案审核', 'pages/AdminAnimalPage');
                    this.menuItem.bind(this)('公告管理', 'pages/AdminAnnouncementPage');
                    this.menuItem.bind(this)('数据统计', 'pages/AdminStatsPage');
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('退出登录');
            Button.debugLine("entry/src/main/ets/pages/mine/MineContent.ets(77:9)", "entry");
            Button.width('92%');
            Button.height(46);
            Button.margin({ top: 16, bottom: 30 });
            Button.backgroundColor('#e74c3c');
            Button.onClick(() => { this.logout(); });
        }, Button);
        Button.pop();
        Column.pop();
        Scroll.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
