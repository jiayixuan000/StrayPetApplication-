if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface LoginPage_Params {
    username?: string;
    password?: string;
    nickname?: string;
    isRegister?: boolean;
    loading?: boolean;
}
import router from "@ohos:router";
import promptAction from "@ohos:promptAction";
import { httpPost } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { ReqLogin, ReqRegister } from '../common/Models';
class LoginPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__username = new ObservedPropertySimplePU('', this, "username");
        this.__password = new ObservedPropertySimplePU('', this, "password");
        this.__nickname = new ObservedPropertySimplePU('', this, "nickname");
        this.__isRegister = new ObservedPropertySimplePU(false, this, "isRegister");
        this.__loading = new ObservedPropertySimplePU(false, this, "loading");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: LoginPage_Params) {
        if (params.username !== undefined) {
            this.username = params.username;
        }
        if (params.password !== undefined) {
            this.password = params.password;
        }
        if (params.nickname !== undefined) {
            this.nickname = params.nickname;
        }
        if (params.isRegister !== undefined) {
            this.isRegister = params.isRegister;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
    }
    updateStateVars(params: LoginPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__username.purgeDependencyOnElmtId(rmElmtId);
        this.__password.purgeDependencyOnElmtId(rmElmtId);
        this.__nickname.purgeDependencyOnElmtId(rmElmtId);
        this.__isRegister.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__username.aboutToBeDeleted();
        this.__password.aboutToBeDeleted();
        this.__nickname.aboutToBeDeleted();
        this.__isRegister.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __username: ObservedPropertySimplePU<string>;
    get username() {
        return this.__username.get();
    }
    set username(newValue: string) {
        this.__username.set(newValue);
    }
    private __password: ObservedPropertySimplePU<string>;
    get password() {
        return this.__password.get();
    }
    set password(newValue: string) {
        this.__password.set(newValue);
    }
    private __nickname: ObservedPropertySimplePU<string>;
    get nickname() {
        return this.__nickname.get();
    }
    set nickname(newValue: string) {
        this.__nickname.set(newValue);
    }
    private __isRegister: ObservedPropertySimplePU<boolean>;
    get isRegister() {
        return this.__isRegister.get();
    }
    set isRegister(newValue: boolean) {
        this.__isRegister.set(newValue);
    }
    private __loading: ObservedPropertySimplePU<boolean>;
    get loading() {
        return this.__loading.get();
    }
    set loading(newValue: boolean) {
        this.__loading.set(newValue);
    }
    aboutToAppear(): void {
        const token: string = AppStorage.get<string>('token') ?? '';
        if (token !== '') {
            this.goMain();
        }
    }
    goMain(): void {
        router.replaceUrl({ url: 'pages/MainPage' });
    }
    login(): void {
        if (this.username === '' || this.password === '') {
            promptAction.showToast({ message: '请输入用户名和密码' });
            return;
        }
        this.loading = true;
        httpPost('/api/auth/login', { username: this.username, password: this.password } as ReqLogin).then((res) => {
            this.loading = false;
            if (res.code === 200) {
                const data = res.data as Record<string, Object>;
                AppStorage.setOrCreate('token', data['token'] as string);
                AppStorage.setOrCreate('userId', data['id'] as number);
                AppStorage.setOrCreate('username', data['username'] as string);
                AppStorage.setOrCreate('nickname', data['nickname'] as string);
                AppStorage.setOrCreate('role', data['role'] as number);
                AppStorage.setOrCreate('avatar', data['avatar'] as string);
                promptAction.showToast({ message: '登录成功' });
                this.goMain();
            }
            else {
                promptAction.showToast({ message: res.msg });
            }
        }).catch((err: Error) => {
            this.loading = false;
            promptAction.showToast({ message: '网络错误，请确认后端已启动' });
        });
    }
    register(): void {
        if (this.username === '' || this.password === '') {
            promptAction.showToast({ message: '请输入用户名和密码' });
            return;
        }
        this.loading = true;
        httpPost('/api/auth/register', { username: this.username, password: this.password, nickname: this.nickname } as ReqRegister)
            .then((res) => {
            this.loading = false;
            if (res.code === 200) {
                promptAction.showToast({ message: '注册成功，正在登录...' });
                this.login();
            }
            else {
                promptAction.showToast({ message: res.msg });
            }
        }).catch((err: Error) => {
            this.loading = false;
            promptAction.showToast({ message: '网络错误，请确认后端已启动' });
        });
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/LoginPage.ets(75:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 顶部标题
            Column.create({ space: 8 });
            Column.debugLine("entry/src/main/ets/pages/LoginPage.ets(77:7)", "entry");
            // 顶部标题
            Column.width('100%');
            // 顶部标题
            Column.margin({ top: 90, bottom: 30 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777217, "type": 20000, params: [], "bundleName": "com.example.straypet", "moduleName": "entry" });
            Image.debugLine("entry/src/main/ets/pages/LoginPage.ets(78:9)", "entry");
            Image.width(90);
            Image.height(90);
            Image.borderRadius(20);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('校园流浪动物救助');
            Text.debugLine("entry/src/main/ets/pages/LoginPage.ets(81:9)", "entry");
            Text.fontSize(26);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('让每一个毛孩子都有家');
            Text.debugLine("entry/src/main/ets/pages/LoginPage.ets(83:9)", "entry");
            Text.fontSize(14);
            Text.fontColor('#8a8a8a');
        }, Text);
        Text.pop();
        // 顶部标题
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.debugLine("entry/src/main/ets/pages/LoginPage.ets(87:7)", "entry");
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '用户名' });
            TextInput.debugLine("entry/src/main/ets/pages/LoginPage.ets(88:9)", "entry");
            TextInput.width('82%');
            TextInput.height(46);
            TextInput.onChange((v: string) => { this.username = v; });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.isRegister) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TextInput.create({ placeholder: '昵称（选填）' });
                        TextInput.debugLine("entry/src/main/ets/pages/LoginPage.ets(93:11)", "entry");
                        TextInput.width('82%');
                        TextInput.height(46);
                        TextInput.onChange((v: string) => { this.nickname = v; });
                    }, TextInput);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '密码' });
            TextInput.debugLine("entry/src/main/ets/pages/LoginPage.ets(98:9)", "entry");
            TextInput.width('82%');
            TextInput.height(46);
            TextInput.type(InputType.Password);
            TextInput.onChange((v: string) => { this.password = v; });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel(this.isRegister ? '注册' : '登录');
            Button.debugLine("entry/src/main/ets/pages/LoginPage.ets(103:9)", "entry");
            Button.width('82%');
            Button.height(46);
            Button.fontSize(18);
            Button.enabled(!this.loading);
            Button.onClick(() => {
                if (this.isRegister) {
                    this.register();
                }
                else {
                    this.login();
                }
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/LoginPage.ets(111:9)", "entry");
            Row.width('82%');
            Row.justifyContent(FlexAlign.End);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.isRegister ? '已有账号？去登录' : '还没有账号？去注册');
            Text.debugLine("entry/src/main/ets/pages/LoginPage.ets(112:11)", "entry");
            Text.fontSize(14);
            Text.fontColor('#5a7bd6');
            Text.onClick(() => { this.isRegister = !this.isRegister; });
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/LoginPage.ets(118:7)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('账号示例：student / volunteer / admin ，密码均为 123456');
            Text.debugLine("entry/src/main/ets/pages/LoginPage.ets(119:7)", "entry");
            Text.fontSize(12);
            Text.fontColor('#b0b0b0');
            Text.margin({ bottom: 24 });
        }, Text);
        Text.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "LoginPage";
    }
}
registerNamedRoute(() => new LoginPage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/LoginPage", pageFullPath: "entry/src/main/ets/pages/LoginPage", integratedHsp: "false", moduleType: "followWithHap" });
