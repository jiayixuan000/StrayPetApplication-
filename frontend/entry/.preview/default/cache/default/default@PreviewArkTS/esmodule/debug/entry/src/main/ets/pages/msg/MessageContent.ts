if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface MessageContent_Params {
    notices?: Notice[];
}
import { httpGet, httpPut } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { Notice } from '../../common/Models';
export class MessageContent extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__notices = new ObservedPropertyObjectPU([], this, "notices");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: MessageContent_Params) {
        if (params.notices !== undefined) {
            this.notices = params.notices;
        }
    }
    updateStateVars(params: MessageContent_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__notices.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__notices.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __notices: ObservedPropertyObjectPU<Notice[]>;
    get notices() {
        return this.__notices.get();
    }
    set notices(newValue: Notice[]) {
        this.__notices.set(newValue);
    }
    aboutToAppear(): void {
        this.load();
    }
    load(): void {
        httpGet('/api/notification').then((res) => {
            if (res.code === 200) {
                this.notices = res.data as Notice[];
            }
        });
    }
    markRead(item: Notice): void {
        httpPut('/api/notification/' + item.id + '/read').then((res) => {
            if (res.code === 200) {
                item.isRead = 1;
                this.notices = this.notices.slice(0);
            }
        });
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/msg/MessageContent.ets(31:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/msg/MessageContent.ets(32:7)", "entry");
            Row.width('100%');
            Row.padding(16);
            Row.justifyContent(FlexAlign.Start);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('消息通知');
            Text.debugLine("entry/src/main/ets/pages/msg/MessageContent.ets(33:9)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.notices.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('暂无消息');
                        Text.debugLine("entry/src/main/ets/pages/msg/MessageContent.ets(37:9)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#b0b0b0');
                        Text.margin({ top: 60 });
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        List.create();
                        List.debugLine("entry/src/main/ets/pages/msg/MessageContent.ets(39:9)", "entry");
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
                                    ListItem.debugLine("entry/src/main/ets/pages/msg/MessageContent.ets(41:13)", "entry");
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Column.create({ space: 6 });
                                        Column.debugLine("entry/src/main/ets/pages/msg/MessageContent.ets(42:15)", "entry");
                                        Column.width('100%');
                                        Column.padding(12);
                                        Column.backgroundColor(Color.White);
                                        Column.borderRadius(10);
                                        Column.margin({ left: 12, right: 12, bottom: 10 });
                                        Column.onClick(() => { this.markRead(item); });
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create();
                                        Row.debugLine("entry/src/main/ets/pages/msg/MessageContent.ets(43:17)", "entry");
                                        Row.width('100%');
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(item.title);
                                        Text.debugLine("entry/src/main/ets/pages/msg/MessageContent.ets(44:19)", "entry");
                                        Text.fontSize(16);
                                        Text.fontWeight(item.isRead === 1 ? FontWeight.Normal : FontWeight.Bold);
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Blank.create();
                                        Blank.debugLine("entry/src/main/ets/pages/msg/MessageContent.ets(45:19)", "entry");
                                    }, Blank);
                                    Blank.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        If.create();
                                        if (item.isRead === 0) {
                                            this.ifElseBranchUpdateFunction(0, () => {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Text.create('未读');
                                                    Text.debugLine("entry/src/main/ets/pages/msg/MessageContent.ets(47:21)", "entry");
                                                    Text.fontSize(11);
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
                                        Text.create(item.content);
                                        Text.debugLine("entry/src/main/ets/pages/msg/MessageContent.ets(50:17)", "entry");
                                        Text.fontSize(13);
                                        Text.fontColor('#666666');
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(item.type);
                                        Text.debugLine("entry/src/main/ets/pages/msg/MessageContent.ets(51:17)", "entry");
                                        Text.fontSize(11);
                                        Text.fontColor('#5a7bd6');
                                    }, Text);
                                    Text.pop();
                                    Column.pop();
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.notices, forEachItemGenFunction, (item: Notice) => item.id.toString(), false, false);
                    }, ForEach);
                    ForEach.pop();
                    List.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
