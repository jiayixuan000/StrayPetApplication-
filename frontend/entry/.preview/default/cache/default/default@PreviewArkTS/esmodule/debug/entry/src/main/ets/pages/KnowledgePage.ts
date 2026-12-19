if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface KnowledgePage_Params {
    list?: Knowledge[];
}
import router from "@ohos:router";
import promptAction from "@ohos:promptAction";
import { httpGet } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { Knowledge } from '../common/Models';
class KnowledgePage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__list = new ObservedPropertyObjectPU([], this, "list");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: KnowledgePage_Params) {
        if (params.list !== undefined) {
            this.list = params.list;
        }
    }
    updateStateVars(params: KnowledgePage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__list.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__list.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __list: ObservedPropertyObjectPU<Knowledge[]>;
    get list() {
        return this.__list.get();
    }
    set list(newValue: Knowledge[]) {
        this.__list.set(newValue);
    }
    aboutToAppear(): void {
        httpGet('/api/knowledge').then((res) => {
            if (res.code === 200) {
                this.list = res.data as Knowledge[];
            }
            else {
                promptAction.showToast({ message: res.msg });
            }
        });
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/KnowledgePage.ets(22:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/KnowledgePage.ets(23:7)", "entry");
            Row.width('100%');
            Row.padding(16);
            Row.justifyContent(FlexAlign.Start);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('养宠科普');
            Text.debugLine("entry/src/main/ets/pages/KnowledgePage.ets(23:15)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create();
            List.debugLine("entry/src/main/ets/pages/KnowledgePage.ets(26:7)", "entry");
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
                        ListItem.debugLine("entry/src/main/ets/pages/KnowledgePage.ets(28:11)", "entry");
                    };
                    const deepRenderFunction = (elmtId, isInitialRender) => {
                        itemCreation(elmtId, isInitialRender);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Column.create({ space: 6 });
                            Column.debugLine("entry/src/main/ets/pages/KnowledgePage.ets(29:13)", "entry");
                            Column.width('100%');
                            Column.padding(12);
                            Column.backgroundColor(Color.White);
                            Column.borderRadius(10);
                            Column.margin({ left: 12, right: 12, bottom: 10 });
                            Column.onClick(() => { router.pushUrl({ url: 'pages/KnowledgeDetailPage', params: { id: item.id } }); });
                        }, Column);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Row.create();
                            Row.debugLine("entry/src/main/ets/pages/KnowledgePage.ets(30:15)", "entry");
                            Row.width('100%');
                        }, Row);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item.title);
                            Text.debugLine("entry/src/main/ets/pages/KnowledgePage.ets(31:17)", "entry");
                            Text.fontSize(16);
                            Text.fontWeight(FontWeight.Bold);
                        }, Text);
                        Text.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Blank.create();
                            Blank.debugLine("entry/src/main/ets/pages/KnowledgePage.ets(32:17)", "entry");
                        }, Blank);
                        Blank.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item.category);
                            Text.debugLine("entry/src/main/ets/pages/KnowledgePage.ets(33:17)", "entry");
                            Text.fontSize(12);
                            Text.fontColor('#ffffff');
                            Text.backgroundColor('#5a7bd6');
                            Text.padding({ left: 8, right: 8, top: 2, bottom: 2 });
                            Text.borderRadius(8);
                        }, Text);
                        Text.pop();
                        Row.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item.content);
                            Text.debugLine("entry/src/main/ets/pages/KnowledgePage.ets(36:15)", "entry");
                            Text.fontSize(13);
                            Text.fontColor('#666');
                            Text.maxLines(2);
                            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                        }, Text);
                        Text.pop();
                        Column.pop();
                        ListItem.pop();
                    };
                    this.observeComponentCreation2(itemCreation2, ListItem);
                    ListItem.pop();
                }
            };
            this.forEachUpdateFunction(elmtId, this.list, forEachItemGenFunction, (item: Knowledge) => item.id.toString(), false, false);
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
        return "KnowledgePage";
    }
}
registerNamedRoute(() => new KnowledgePage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/KnowledgePage", pageFullPath: "entry/src/main/ets/pages/KnowledgePage", integratedHsp: "false", moduleType: "followWithHap" });
