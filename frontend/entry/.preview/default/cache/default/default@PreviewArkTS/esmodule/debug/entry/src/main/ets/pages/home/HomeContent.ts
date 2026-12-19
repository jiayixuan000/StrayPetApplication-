if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface HomeContent_Params {
    announcements?: Announcement[];
    animals?: Animal[];
    filter?: string;
}
import router from "@ohos:router";
import { httpGet } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import { fullUrl } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { Animal, Announcement } from '../../common/Models';
export class HomeContent extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__announcements = new ObservedPropertyObjectPU([], this, "announcements");
        this.__animals = new ObservedPropertyObjectPU([], this, "animals");
        this.__filter = new ObservedPropertySimplePU('全部', this, "filter");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: HomeContent_Params) {
        if (params.announcements !== undefined) {
            this.announcements = params.announcements;
        }
        if (params.animals !== undefined) {
            this.animals = params.animals;
        }
        if (params.filter !== undefined) {
            this.filter = params.filter;
        }
    }
    updateStateVars(params: HomeContent_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__announcements.purgeDependencyOnElmtId(rmElmtId);
        this.__animals.purgeDependencyOnElmtId(rmElmtId);
        this.__filter.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__announcements.aboutToBeDeleted();
        this.__animals.aboutToBeDeleted();
        this.__filter.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __announcements: ObservedPropertyObjectPU<Announcement[]>;
    get announcements() {
        return this.__announcements.get();
    }
    set announcements(newValue: Announcement[]) {
        this.__announcements.set(newValue);
    }
    private __animals: ObservedPropertyObjectPU<Animal[]>;
    get animals() {
        return this.__animals.get();
    }
    set animals(newValue: Animal[]) {
        this.__animals.set(newValue);
    }
    private __filter: ObservedPropertySimplePU<string>;
    get filter() {
        return this.__filter.get();
    }
    set filter(newValue: string) {
        this.__filter.set(newValue);
    }
    aboutToAppear(): void {
        this.loadAll();
    }
    loadAll(): void {
        httpGet('/api/announcement').then((res) => {
            if (res.code === 200) {
                this.announcements = res.data as Announcement[];
            }
        });
        this.loadAnimals();
    }
    loadAnimals(): void {
        let path: string = '/api/animal';
        if (this.filter !== '全部') {
            path = path + '?species=' + encodeURIComponent(this.filter);
        }
        httpGet(path).then((res) => {
            if (res.code === 200) {
                this.animals = res.data as Animal[];
            }
        });
    }
    statusColor(s: string): string {
        if (s === '待领养')
            return '#2ea44f';
        if (s === '救助中')
            return '#e67e22';
        return '#8a8a8a';
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(45:5)", "entry");
            Scroll.width('100%');
            Scroll.height('100%');
            Scroll.backgroundColor('#f5f7fb');
            Scroll.scrollBar(BarState.Off);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(46:7)", "entry");
            Column.width('100%');
            Column.alignItems(HorizontalAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 公告轮播
            if (this.announcements.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Swiper.create();
                        Swiper.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(49:11)", "entry");
                        Swiper.width('92%');
                        Swiper.height(120);
                        Swiper.autoPlay(true);
                        Swiper.loop(true);
                        Swiper.indicator(true);
                        Swiper.margin({ top: 10 });
                    }, Swiper);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(51:15)", "entry");
                                Column.width('100%');
                                Column.padding(16);
                                Column.alignItems(HorizontalAlign.Start);
                                Column.backgroundColor('#5a7bd6');
                                Column.borderRadius(12);
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(item.title);
                                Text.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(52:17)", "entry");
                                Text.fontSize(18);
                                Text.fontWeight(FontWeight.Bold);
                                Text.fontColor('#ffffff');
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(item.type);
                                Text.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(53:17)", "entry");
                                Text.fontSize(12);
                                Text.fontColor('#ffe6b3');
                                Text.margin({ top: 4 });
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(item.content);
                                Text.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(54:17)", "entry");
                                Text.fontSize(12);
                                Text.fontColor('#ffffff');
                                Text.maxLines(2);
                                Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                Text.margin({ top: 8 });
                            }, Text);
                            Text.pop();
                            Column.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.announcements, forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    Swiper.pop();
                });
            }
            // 分类筛选
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 分类筛选
            Row.create({ space: 10 });
            Row.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(65:9)", "entry");
            // 分类筛选
            Row.margin({ top: 12 });
            // 分类筛选
            Row.width('100%');
            // 分类筛选
            Row.justifyContent(FlexAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const f = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(f);
                    Text.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(67:13)", "entry");
                    Text.fontSize(14);
                    Text.fontColor(this.filter === f ? '#ffffff' : '#444444');
                    Text.padding({ left: 16, right: 16, top: 6, bottom: 6 });
                    Text.backgroundColor(this.filter === f ? '#5a7bd6' : '#ffffff');
                    Text.borderRadius(16);
                    Text.onClick(() => {
                        this.filter = f;
                        this.loadAnimals();
                    });
                }, Text);
                Text.pop();
            };
            this.forEachUpdateFunction(elmtId, ['全部', '猫', '狗'], forEachItemGenFunction);
        }, ForEach);
        ForEach.pop();
        // 分类筛选
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('待领养毛孩子');
            Text.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(80:9)", "entry");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.width('100%');
            Text.textAlign(TextAlign.Start);
            Text.padding({ left: 16, top: 8, bottom: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 动物列表
            if (this.animals.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('暂无符合条件的动物');
                        Text.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(86:11)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#b0b0b0');
                        Text.margin({ top: 40 });
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        List.create();
                        List.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(88:11)", "entry");
                        List.width('100%');
                        List.scrollBar(BarState.Off);
                        List.edgeEffect(EdgeEffect.Spring);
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
                                    ListItem.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(90:15)", "entry");
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create({ space: 12 });
                                        Row.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(91:17)", "entry");
                                        Row.width('100%');
                                        Row.padding(12);
                                        Row.backgroundColor(Color.White);
                                        Row.borderRadius(10);
                                        Row.margin({ left: 12, right: 12, bottom: 10 });
                                        Row.onClick(() => {
                                            router.pushUrl({ url: 'pages/AnimalDetailPage', params: { id: item.id } });
                                        });
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Image.create(fullUrl(item.photos.split(',')[0]));
                                        Image.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(92:19)", "entry");
                                        Image.width(80);
                                        Image.height(80);
                                        Image.borderRadius(10);
                                        Image.objectFit(ImageFit.Cover);
                                    }, Image);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Column.create({ space: 5 });
                                        Column.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(94:19)", "entry");
                                        Column.alignItems(HorizontalAlign.Start);
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create();
                                        Row.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(95:21)", "entry");
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(item.name);
                                        Text.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(96:23)", "entry");
                                        Text.fontSize(18);
                                        Text.fontWeight(FontWeight.Bold);
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(item.species);
                                        Text.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(97:23)", "entry");
                                        Text.fontSize(12);
                                        Text.fontColor('#8a8a8a');
                                    }, Text);
                                    Text.pop();
                                    Row.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create('年龄：' + (item.age === null ? '未知' : item.age));
                                        Text.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(99:21)", "entry");
                                        Text.fontSize(13);
                                        Text.fontColor('#666666');
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(item.status);
                                        Text.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(100:21)", "entry");
                                        Text.fontSize(12);
                                        Text.fontColor(this.statusColor(item.status));
                                        Text.padding({ left: 8, right: 8, top: 2, bottom: 2 });
                                        Text.backgroundColor('#f0f0f0');
                                        Text.borderRadius(8);
                                    }, Text);
                                    Text.pop();
                                    Column.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Blank.create();
                                        Blank.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(104:19)", "entry");
                                    }, Blank);
                                    Blank.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create('查看 >');
                                        Text.debugLine("entry/src/main/ets/pages/home/HomeContent.ets(105:19)", "entry");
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
                        this.forEachUpdateFunction(elmtId, this.animals, forEachItemGenFunction, (item: Animal) => item.id.toString(), false, false);
                    }, ForEach);
                    ForEach.pop();
                    List.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
        Scroll.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
