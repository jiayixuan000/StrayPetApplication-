if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface AdminUserPage_Params {
    list?: UserInfo[];
}
import promptAction from "@ohos:promptAction";
import { httpGet, httpPut } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { UserInfo, ReqRole, ReqNum } from '../common/Models';
class AdminUserPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__list = new ObservedPropertyObjectPU([], this, "list");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: AdminUserPage_Params) {
        if (params.list !== undefined) {
            this.list = params.list;
        }
    }
    updateStateVars(params: AdminUserPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__list.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__list.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __list: ObservedPropertyObjectPU<UserInfo[]>;
    get list() {
        return this.__list.get();
    }
    set list(newValue: UserInfo[]) {
        this.__list.set(newValue);
    }
    aboutToAppear(): void {
        this.load();
    }
    load(): void {
        httpGet('/api/user').then((res) => {
            if (res.code === 200) {
                this.list = res.data as UserInfo[];
            }
        });
    }
    setRole(id: number): void {
        httpPut('/api/user/' + id + '/role', { role: 1 } as ReqRole).then((res) => {
            promptAction.showToast({ message: res.code === 200 ? '已开通志愿者' : res.msg });
            this.load();
        });
    }
    setStatus(id: number, status: number): void {
        httpPut('/api/user/' + id + '/status', { status: status } as ReqNum).then((res) => {
            promptAction.showToast({ message: status === 1 ? '已封禁' : '已解封' });
            this.load();
        });
    }
    roleText(r: number): string {
        return r === 2 ? '管理员' : (r === 1 ? '志愿者' : '学生');
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(42:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(43:7)", "entry");
            Row.width('100%');
            Row.padding(16);
            Row.justifyContent(FlexAlign.Start);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('用户管理');
            Text.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(43:15)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create();
            List.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(46:7)", "entry");
            List.width('100%');
            List.scrollBar(BarState.Off);
        }, List);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const item = _item;
                {
                    const itemCreation = (elmtId, isInitialRender) => {
                        ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                        ListItem.create(deepRenderFunction, true);
                        if (!isInitialRender) {
                            ListItem.pop();
                        }
                        ViewStackProcessor.StopGetAccessRecording();
                    };
                    const itemCreation2 = (elmtId, isInitialRender) => {
                        ListItem.create(deepRenderFunction, true);
                        ListItem.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(48:11)", "entry");
                    };
                    const deepRenderFunction = (elmtId, isInitialRender) => {
                        itemCreation(elmtId, isInitialRender);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Column.create({ space: 6 });
                            Column.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(49:13)", "entry");
                            Column.width('100%');
                            Column.padding(12);
                            Column.backgroundColor(Color.White);
                            Column.borderRadius(10);
                            Column.margin({ left: 12, right: 12, bottom: 10 });
                        }, Column);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Row.create();
                            Row.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(50:15)", "entry");
                            Row.width('100%');
                        }, Row);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item.username + '（' + item.nickname + '）');
                            Text.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(51:17)", "entry");
                            Text.fontSize(15);
                            Text.fontWeight(FontWeight.Bold);
                        }, Text);
                        Text.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Blank.create();
                            Blank.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(52:17)", "entry");
                        }, Blank);
                        Blank.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(this.roleText(item.role));
                            Text.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(53:17)", "entry");
                            Text.fontSize(12);
                            Text.fontColor('#5a7bd6');
                        }, Text);
                        Text.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            If.create();
                            if (item.status === 1) {
                                this.ifElseBranchUpdateFunction(0, () => {
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create('已封禁');
                                        Text.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(55:19)", "entry");
                                        Text.fontSize(12);
                                        Text.fontColor('#e74c3c');
                                    }, Text);
                                    Text.pop();
                                });
                            }
                            else {
                                this.ifElseBranchUpdateFunction(1, () => {
                                });
                            }
                        }, If);
                        If.pop();
                        Row.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Row.create({ space: 10 });
                            Row.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(58:15)", "entry");
                            Row.width('100%');
                            Row.justifyContent(FlexAlign.End);
                        }, Row);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            If.create();
                            if (item.role === 0) {
                                this.ifElseBranchUpdateFunction(0, () => {
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Button.createWithLabel('开通志愿者');
                                        Button.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(60:19)", "entry");
                                        Button.fontSize(12);
                                        Button.height(30);
                                        Button.onClick(() => { this.setRole(item.id); });
                                    }, Button);
                                    Button.pop();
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
                            if (item.status === 0) {
                                this.ifElseBranchUpdateFunction(0, () => {
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Button.createWithLabel('封禁');
                                        Button.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(63:19)", "entry");
                                        Button.fontSize(12);
                                        Button.height(30);
                                        Button.backgroundColor('#e74c3c');
                                        Button.onClick(() => { this.setStatus(item.id, 1); });
                                    }, Button);
                                    Button.pop();
                                });
                            }
                            else {
                                this.ifElseBranchUpdateFunction(1, () => {
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Button.createWithLabel('解封');
                                        Button.debugLine("entry/src/main/ets/pages/AdminUserPage.ets(66:19)", "entry");
                                        Button.fontSize(12);
                                        Button.height(30);
                                        Button.backgroundColor('#2ea44f');
                                        Button.onClick(() => { this.setStatus(item.id, 0); });
                                    }, Button);
                                    Button.pop();
                                });
                            }
                        }, If);
                        If.pop();
                        Row.pop();
                        Column.pop();
                        ListItem.pop();
                    };
                    this.observeComponentCreation2(itemCreation2, ListItem);
                    ListItem.pop();
                }
            };
            this.forEachUpdateFunction(elmtId, this.list, forEachItemGenFunction, (item: UserInfo) => item.id.toString(), false, false);
        }, ForEach);
        ForEach.pop();
        List.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "AdminUserPage";
    }
}
registerNamedRoute(() => new AdminUserPage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/AdminUserPage", pageFullPath: "entry/src/main/ets/pages/AdminUserPage", integratedHsp: "false", moduleType: "followWithHap" });
