if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface KnowledgeDetailPage_Params {
    item?: Knowledge | null;
}
import router from "@ohos:router";
import promptAction from "@ohos:promptAction";
import { httpGet, fullUrl } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { Knowledge } from '../common/Models';
class KnowledgeDetailPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__item = new ObservedPropertyObjectPU(null, this, "item");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: KnowledgeDetailPage_Params) {
        if (params.item !== undefined) {
            this.item = params.item;
        }
    }
    updateStateVars(params: KnowledgeDetailPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__item.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__item.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __item: ObservedPropertyObjectPU<Knowledge | null>;
    get item() {
        return this.__item.get();
    }
    set item(newValue: Knowledge | null) {
        this.__item.set(newValue);
    }
    aboutToAppear(): void {
        const params = router.getParams() as Record<string, Object>;
        const id: number = Number(params['id']);
        httpGet('/api/knowledge/' + id).then((res) => {
            if (res.code === 200) {
                this.item = res.data as Knowledge;
            }
            else {
                promptAction.showToast({ message: res.msg });
            }
        });
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/KnowledgeDetailPage.ets(24:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#ffffff');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.item !== null) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        // 科普视频（Video 组件，鸿蒙考点）
                        if (this.item.videoUrl !== '') {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Video.create({ src: fullUrl(this.item.videoUrl), previewUri: '' });
                                    Video.debugLine("entry/src/main/ets/pages/KnowledgeDetailPage.ets(28:11)", "entry");
                                    Video.width('100%');
                                    Video.height(220);
                                    Video.controls(true);
                                    Video.autoPlay(false);
                                }, Video);
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Scroll.create();
                        Scroll.debugLine("entry/src/main/ets/pages/KnowledgeDetailPage.ets(33:9)", "entry");
                        Scroll.width('100%');
                        Scroll.scrollBar(BarState.Off);
                    }, Scroll);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 10 });
                        Column.debugLine("entry/src/main/ets/pages/KnowledgeDetailPage.ets(34:11)", "entry");
                        Column.width('100%');
                        Column.alignItems(HorizontalAlign.Center);
                        Column.padding({ top: 12 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.item.category);
                        Text.debugLine("entry/src/main/ets/pages/KnowledgeDetailPage.ets(35:13)", "entry");
                        Text.fontSize(13);
                        Text.fontColor('#5a7bd6');
                        Text.width('92%');
                        Text.textAlign(TextAlign.Start);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.item.title);
                        Text.debugLine("entry/src/main/ets/pages/KnowledgeDetailPage.ets(36:13)", "entry");
                        Text.fontSize(22);
                        Text.fontWeight(FontWeight.Bold);
                        Text.width('92%');
                        Text.textAlign(TextAlign.Start);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.item.content);
                        Text.debugLine("entry/src/main/ets/pages/KnowledgeDetailPage.ets(37:13)", "entry");
                        Text.fontSize(15);
                        Text.fontColor('#444');
                        Text.lineHeight(26);
                        Text.width('92%');
                        Text.padding({ bottom: 20 });
                    }, Text);
                    Text.pop();
                    Column.pop();
                    Scroll.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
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
    static getEntryName(): string {
        return "KnowledgeDetailPage";
    }
}
registerNamedRoute(() => new KnowledgeDetailPage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/KnowledgeDetailPage", pageFullPath: "entry/src/main/ets/pages/KnowledgeDetailPage", integratedHsp: "false", moduleType: "followWithHap" });
