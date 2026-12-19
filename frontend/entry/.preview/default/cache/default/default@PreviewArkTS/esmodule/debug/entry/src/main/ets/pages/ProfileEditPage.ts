if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface ProfileEditPage_Params {
    nickname?: string;
    phone?: string;
    email?: string;
    avatar?: string;
}
import router from "@ohos:router";
import promptAction from "@ohos:promptAction";
import { httpGet, httpPut, fullUrl } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { UserInfo, ReqProfile } from '../common/Models';
class ProfileEditPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__nickname = new ObservedPropertySimplePU('', this, "nickname");
        this.__phone = new ObservedPropertySimplePU('', this, "phone");
        this.__email = new ObservedPropertySimplePU('', this, "email");
        this.__avatar = new ObservedPropertySimplePU('', this, "avatar");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: ProfileEditPage_Params) {
        if (params.nickname !== undefined) {
            this.nickname = params.nickname;
        }
        if (params.phone !== undefined) {
            this.phone = params.phone;
        }
        if (params.email !== undefined) {
            this.email = params.email;
        }
        if (params.avatar !== undefined) {
            this.avatar = params.avatar;
        }
    }
    updateStateVars(params: ProfileEditPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__nickname.purgeDependencyOnElmtId(rmElmtId);
        this.__phone.purgeDependencyOnElmtId(rmElmtId);
        this.__email.purgeDependencyOnElmtId(rmElmtId);
        this.__avatar.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__nickname.aboutToBeDeleted();
        this.__phone.aboutToBeDeleted();
        this.__email.aboutToBeDeleted();
        this.__avatar.aboutToBeDeleted();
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
    private __phone: ObservedPropertySimplePU<string>;
    get phone() {
        return this.__phone.get();
    }
    set phone(newValue: string) {
        this.__phone.set(newValue);
    }
    private __email: ObservedPropertySimplePU<string>;
    get email() {
        return this.__email.get();
    }
    set email(newValue: string) {
        this.__email.set(newValue);
    }
    private __avatar: ObservedPropertySimplePU<string>;
    get avatar() {
        return this.__avatar.get();
    }
    set avatar(newValue: string) {
        this.__avatar.set(newValue);
    }
    aboutToAppear(): void {
        httpGet('/api/user/me').then((res) => {
            if (res.code === 200) {
                const u = res.data as UserInfo;
                this.nickname = u.nickname === null ? '' : u.nickname;
                this.phone = u.phone === null ? '' : u.phone;
                this.email = u.email === null ? '' : u.email;
                this.avatar = u.avatar === null ? '' : u.avatar;
            }
        });
    }
    save(): void {
        httpPut('/api/user/profile', { nickname: this.nickname, phone: this.phone, email: this.email } as ReqProfile)
            .then((res) => {
            if (res.code === 200) {
                AppStorage.setOrCreate('nickname', this.nickname);
                promptAction.showToast({ message: '保存成功' });
                router.back();
            }
            else {
                promptAction.showToast({ message: res.msg });
            }
        }).catch((err: Error) => {
            promptAction.showToast({ message: '网络错误' });
        });
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/ProfileEditPage.ets(42:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/ProfileEditPage.ets(43:7)", "entry");
            Row.width('100%');
            Row.padding(16);
            Row.justifyContent(FlexAlign.Start);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('个人信息修改');
            Text.debugLine("entry/src/main/ets/pages/ProfileEditPage.ets(43:15)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.debugLine("entry/src/main/ets/pages/ProfileEditPage.ets(46:7)", "entry");
            Column.width('100%');
            Column.alignItems(HorizontalAlign.Center);
            Column.margin({ top: 10 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.avatar !== '') {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(fullUrl(this.avatar));
                        Image.debugLine("entry/src/main/ets/pages/ProfileEditPage.ets(48:11)", "entry");
                        Image.width(70);
                        Image.height(70);
                        Image.borderRadius(35);
                        Image.objectFit(ImageFit.Cover);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create({ "id": 16777217, "type": 20000, params: [], "bundleName": "com.example.straypet", "moduleName": "entry" });
                        Image.debugLine("entry/src/main/ets/pages/ProfileEditPage.ets(50:11)", "entry");
                        Image.width(70);
                        Image.height(70);
                        Image.borderRadius(35);
                    }, Image);
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('头像暂支持管理员/志愿者上传，学生请使用昵称修改');
            Text.debugLine("entry/src/main/ets/pages/ProfileEditPage.ets(52:9)", "entry");
            Text.fontSize(12);
            Text.fontColor('#b0b0b0');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '昵称', text: this.nickname });
            TextInput.debugLine("entry/src/main/ets/pages/ProfileEditPage.ets(54:9)", "entry");
            TextInput.width('90%');
            TextInput.height(44);
            TextInput.onChange((v: string) => { this.nickname = v; });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '手机号', text: this.phone });
            TextInput.debugLine("entry/src/main/ets/pages/ProfileEditPage.ets(57:9)", "entry");
            TextInput.width('90%');
            TextInput.height(44);
            TextInput.type(InputType.PhoneNumber);
            TextInput.onChange((v: string) => { this.phone = v; });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '邮箱', text: this.email });
            TextInput.debugLine("entry/src/main/ets/pages/ProfileEditPage.ets(60:9)", "entry");
            TextInput.width('90%');
            TextInput.height(44);
            TextInput.type(InputType.Email);
            TextInput.onChange((v: string) => { this.email = v; });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('保存');
            Button.debugLine("entry/src/main/ets/pages/ProfileEditPage.ets(64:9)", "entry");
            Button.width('92%');
            Button.height(46);
            Button.fontSize(17);
            Button.onClick(() => { this.save(); });
        }, Button);
        Button.pop();
        Column.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "ProfileEditPage";
    }
}
registerNamedRoute(() => new ProfileEditPage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/ProfileEditPage", pageFullPath: "entry/src/main/ets/pages/ProfileEditPage", integratedHsp: "false", moduleType: "followWithHap" });
