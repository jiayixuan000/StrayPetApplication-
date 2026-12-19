if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface FavoritePage_Params {
    items?: Record<string, Object>[];
}
import router from "@ohos:router";
import promptAction from "@ohos:promptAction";
import { httpGet, fullUrl } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { Animal } from '../common/Models';
class FavoritePage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__items = new ObservedPropertyObjectPU([], this, "items");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: FavoritePage_Params) {
        if (params.items !== undefined) {
            this.items = params.items;
        }
    }
    updateStateVars(params: FavoritePage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__items.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__items.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __items: ObservedPropertyObjectPU<Record<string, Object>[]>;
    get items() {
        return this.__items.get();
    }
    set items(newValue: Record<string, Object>[]) {
        this.__items.set(newValue);
    }
    aboutToAppear(): void {
        httpGet('/api/favorite/mine').then((res) => {
            if (res.code === 200) {
                this.items = res.data as Array<Record<string, Object>>;
            }
            else {
                promptAction.showToast({ message: res.msg });
            }
        });
    }
    animalOf(entry: Record<string, Object>): Animal {
        return entry['animal'] as Animal;
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/FavoritePage.ets(26:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/FavoritePage.ets(27:7)", "entry");
            Row.width('100%');
            Row.padding(16);
            Row.justifyContent(FlexAlign.Start);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('我的收藏');
            Text.debugLine("entry/src/main/ets/pages/FavoritePage.ets(27:15)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.items.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('暂无收藏，去首页看看毛孩子吧');
                        Text.debugLine("entry/src/main/ets/pages/FavoritePage.ets(31:9)", "entry");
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
                        List.debugLine("entry/src/main/ets/pages/FavoritePage.ets(33:9)", "entry");
                        List.width('100%');
                        List.scrollBar(BarState.Off);
                    }, List);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const entry = _item;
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
                                    ListItem.debugLine("entry/src/main/ets/pages/FavoritePage.ets(35:13)", "entry");
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create({ space: 10 });
                                        Row.debugLine("entry/src/main/ets/pages/FavoritePage.ets(36:15)", "entry");
                                        Row.width('100%');
                                        Row.padding(12);
                                        Row.backgroundColor(Color.White);
                                        Row.borderRadius(10);
                                        Row.margin({ left: 12, right: 12, bottom: 10 });
                                        Row.onClick(() => { router.pushUrl({ url: 'pages/AnimalDetailPage', params: { id: this.animalOf(entry).id } }); });
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Image.create(fullUrl(this.animalOf(entry).photos.split(',')[0]));
                                        Image.debugLine("entry/src/main/ets/pages/FavoritePage.ets(37:17)", "entry");
                                        Image.width(72);
                                        Image.height(72);
                                        Image.borderRadius(8);
                                        Image.objectFit(ImageFit.Cover);
                                    }, Image);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Column.create({ space: 4 });
                                        Column.debugLine("entry/src/main/ets/pages/FavoritePage.ets(39:17)", "entry");
                                        Column.alignItems(HorizontalAlign.Start);
                                        Column.layoutWeight(1);
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(this.animalOf(entry).name);
                                        Text.debugLine("entry/src/main/ets/pages/FavoritePage.ets(40:19)", "entry");
                                        Text.fontSize(16);
                                        Text.fontWeight(FontWeight.Bold);
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(this.animalOf(entry).species + ' · ' + (this.animalOf(entry).age === null ? '未知年龄' : this.animalOf(entry).age));
                                        Text.debugLine("entry/src/main/ets/pages/FavoritePage.ets(41:19)", "entry");
                                        Text.fontSize(13);
                                        Text.fontColor('#888');
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(this.animalOf(entry).status);
                                        Text.debugLine("entry/src/main/ets/pages/FavoritePage.ets(43:19)", "entry");
                                        Text.fontSize(12);
                                        Text.fontColor('#2ea6a9');
                                    }, Text);
                                    Text.pop();
                                    Column.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Blank.create();
                                        Blank.debugLine("entry/src/main/ets/pages/FavoritePage.ets(45:17)", "entry");
                                    }, Blank);
                                    Blank.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create('查看 >');
                                        Text.debugLine("entry/src/main/ets/pages/FavoritePage.ets(46:17)", "entry");
                                        Text.fontSize(13);
                                        Text.fontColor('#5a7bd6');
                                    }, Text);
                                    Text.pop();
                                    Row.pop();
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.items, forEachItemGenFunction, (entry: Record<string, Object>) => this.animalOf(entry).id.toString(), false, false);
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
    static getEntryName(): string {
        return "FavoritePage";
    }
}
registerNamedRoute(() => new FavoritePage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/FavoritePage", pageFullPath: "entry/src/main/ets/pages/FavoritePage", integratedHsp: "false", moduleType: "followWithHap" });
