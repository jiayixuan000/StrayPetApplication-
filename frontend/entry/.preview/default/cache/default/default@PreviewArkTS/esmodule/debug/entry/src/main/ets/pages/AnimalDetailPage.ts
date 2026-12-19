if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface AnimalDetailPage_Params {
    animal?: Animal | null;
    photos?: string[];
    currentPhoto?: string;
    photoIdx?: number;
    favStatus?: string;
}
import router from "@ohos:router";
import promptAction from "@ohos:promptAction";
import { httpGet, httpPost, httpDelete, fullUrl } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { Animal, ReqFavorite } from '../common/Models';
class AnimalDetailPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__animal = new ObservedPropertyObjectPU(null, this, "animal");
        this.__photos = new ObservedPropertyObjectPU([], this, "photos");
        this.__currentPhoto = new ObservedPropertySimplePU('', this, "currentPhoto");
        this.__photoIdx = new ObservedPropertySimplePU(0, this, "photoIdx");
        this.__favStatus = new ObservedPropertySimplePU('收藏', this, "favStatus");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: AnimalDetailPage_Params) {
        if (params.animal !== undefined) {
            this.animal = params.animal;
        }
        if (params.photos !== undefined) {
            this.photos = params.photos;
        }
        if (params.currentPhoto !== undefined) {
            this.currentPhoto = params.currentPhoto;
        }
        if (params.photoIdx !== undefined) {
            this.photoIdx = params.photoIdx;
        }
        if (params.favStatus !== undefined) {
            this.favStatus = params.favStatus;
        }
    }
    updateStateVars(params: AnimalDetailPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__animal.purgeDependencyOnElmtId(rmElmtId);
        this.__photos.purgeDependencyOnElmtId(rmElmtId);
        this.__currentPhoto.purgeDependencyOnElmtId(rmElmtId);
        this.__photoIdx.purgeDependencyOnElmtId(rmElmtId);
        this.__favStatus.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__animal.aboutToBeDeleted();
        this.__photos.aboutToBeDeleted();
        this.__currentPhoto.aboutToBeDeleted();
        this.__photoIdx.aboutToBeDeleted();
        this.__favStatus.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __animal: ObservedPropertyObjectPU<Animal | null>;
    get animal() {
        return this.__animal.get();
    }
    set animal(newValue: Animal | null) {
        this.__animal.set(newValue);
    }
    private __photos: ObservedPropertyObjectPU<string[]>;
    get photos() {
        return this.__photos.get();
    }
    set photos(newValue: string[]) {
        this.__photos.set(newValue);
    }
    private __currentPhoto: ObservedPropertySimplePU<string>;
    get currentPhoto() {
        return this.__currentPhoto.get();
    }
    set currentPhoto(newValue: string) {
        this.__currentPhoto.set(newValue);
    }
    private __photoIdx: ObservedPropertySimplePU<number>;
    get photoIdx() {
        return this.__photoIdx.get();
    }
    set photoIdx(newValue: number) {
        this.__photoIdx.set(newValue);
    }
    private __favStatus: ObservedPropertySimplePU<string>;
    get favStatus() {
        return this.__favStatus.get();
    }
    set favStatus(newValue: string) {
        this.__favStatus.set(newValue);
    }
    aboutToAppear(): void {
        const params = router.getParams() as Record<string, Object>;
        const id: number = Number(params['id']);
        this.load(id);
    }
    load(id: number): void {
        httpGet('/api/animal/' + id).then((res) => {
            if (res.code === 200) {
                const a = res.data as Animal;
                this.animal = a;
                this.photos = a.photos === '' ? [] : a.photos.split(',');
                if (this.photos.length > 0) {
                    this.currentPhoto = this.photos[0];
                }
            }
            else {
                promptAction.showToast({ message: res.msg });
            }
        });
    }
    toggleFav(): void {
        if (this.animal === null)
            return;
        if (this.favStatus === '已收藏') {
            httpDelete('/api/favorite/' + this.animal.id).then(() => { this.favStatus = '收藏'; });
        }
        else {
            httpPost('/api/favorite', { animalId: this.animal.id } as ReqFavorite).then(() => { this.favStatus = '已收藏'; });
        }
    }
    apply(): void {
        if (this.animal === null)
            return;
        router.pushUrl({
            url: 'pages/ApplyPage',
            params: { animalId: this.animal.id, animalName: this.animal.name }
        });
    }
    yesText(n: number | null): string {
        return n === 1 ? '是' : '否';
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(58:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.animal !== null) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.currentPhoto !== '') {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Image.create(fullUrl(this.currentPhoto));
                                    Image.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(61:11)", "entry");
                                    Image.width('100%');
                                    Image.height(250);
                                    Image.objectFit(ImageFit.Cover);
                                }, Image);
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 8 });
                        Row.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(64:9)", "entry");
                        Row.width('100%');
                        Row.padding({ left: 12, right: 12, top: 8 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = (_item, index: number) => {
                            const p = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create(fullUrl(p));
                                Image.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(66:13)", "entry");
                                Image.width(60);
                                Image.height(60);
                                Image.borderRadius(6);
                                Image.objectFit(ImageFit.Cover);
                                Image.border({ width: this.photoIdx === index ? 2 : 0, color: '#5a7bd6' });
                                Image.onClick(() => {
                                    this.currentPhoto = p;
                                    this.photoIdx = index;
                                });
                            }, Image);
                        };
                        this.forEachUpdateFunction(elmtId, this.photos, forEachItemGenFunction, (p: string) => p, true, false);
                    }, ForEach);
                    ForEach.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Scroll.create();
                        Scroll.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(76:9)", "entry");
                        Scroll.width('100%');
                        Scroll.scrollBar(BarState.Off);
                    }, Scroll);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 10 });
                        Column.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(77:11)", "entry");
                        Column.width('100%');
                        Column.alignItems(HorizontalAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 8 });
                        Row.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(78:13)", "entry");
                        Row.width('94%');
                        Row.justifyContent(FlexAlign.Start);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.animal.name);
                        Text.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(79:15)", "entry");
                        Text.fontSize(24);
                        Text.fontWeight(FontWeight.Bold);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.animal.species);
                        Text.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(80:15)", "entry");
                        Text.fontSize(16);
                        Text.fontColor('#8a8a8a');
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.animal.status);
                        Text.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(81:15)", "entry");
                        Text.fontSize(12);
                        Text.fontColor('#ffffff');
                        Text.backgroundColor('#2ea6a9');
                        Text.padding({ left: 8, right: 8, top: 3, bottom: 3 });
                        Text.borderRadius(6);
                    }, Text);
                    Text.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 24 });
                        Row.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(85:13)", "entry");
                        Row.width('94%');
                        Row.justifyContent(FlexAlign.Start);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('性别 ' + this.animal.gender);
                        Text.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(86:15)", "entry");
                        Text.fontSize(13);
                        Text.fontColor('#444');
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('年龄 ' + (this.animal.age === null ? '未知' : this.animal.age));
                        Text.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(87:15)", "entry");
                        Text.fontSize(13);
                        Text.fontColor('#444');
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('毛色 ' + this.animal.furColor);
                        Text.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(88:15)", "entry");
                        Text.fontSize(13);
                        Text.fontColor('#444');
                    }, Text);
                    Text.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('救助地点：' + this.animal.rescueLocation);
                        Text.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(91:13)", "entry");
                        Text.fontSize(13);
                        Text.fontColor('#666');
                        Text.width('94%');
                        Text.textAlign(TextAlign.Start);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 8 });
                        Column.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(94:13)", "entry");
                        Column.width('94%');
                        Column.padding(12);
                        Column.backgroundColor(Color.White);
                        Column.borderRadius(8);
                        Column.alignItems(HorizontalAlign.Start);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('健康信息');
                        Text.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(95:15)", "entry");
                        Text.fontSize(16);
                        Text.fontWeight(FontWeight.Bold);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 24 });
                        Row.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(96:15)", "entry");
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('疫苗：' + this.yesText(this.animal.vaccine));
                        Text.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(97:17)", "entry");
                        Text.fontSize(13);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('驱虫：' + this.yesText(this.animal.deworming));
                        Text.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(98:17)", "entry");
                        Text.fontSize(13);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('绝育：' + this.yesText(this.animal.neutered));
                        Text.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(99:17)", "entry");
                        Text.fontSize(13);
                    }, Text);
                    Text.pop();
                    Row.pop();
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('性格：' + this.animal.personality);
                        Text.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(105:13)", "entry");
                        Text.fontSize(14);
                        Text.width('94%');
                        Text.textAlign(TextAlign.Start);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('介绍：' + this.animal.description);
                        Text.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(106:13)", "entry");
                        Text.fontSize(14);
                        Text.fontColor('#555');
                        Text.lineHeight(22);
                        Text.width('94%');
                        Text.textAlign(TextAlign.Start);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 12 });
                        Row.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(109:13)", "entry");
                        Row.width('94%');
                        Row.padding({ bottom: 30 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel(this.favStatus === '已收藏' ? '取消收藏' : '收藏');
                        Button.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(110:15)", "entry");
                        Button.layoutWeight(1);
                        Button.height(44);
                        Button.backgroundColor('#e8b04a');
                        Button.onClick(() => { this.toggleFav(); });
                    }, Button);
                    Button.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('申请领养');
                        Button.debugLine("entry/src/main/ets/pages/AnimalDetailPage.ets(113:15)", "entry");
                        Button.layoutWeight(1);
                        Button.height(44);
                        Button.enabled(this.animal.status === '待领养');
                        Button.onClick(() => { this.apply(); });
                    }, Button);
                    Button.pop();
                    Row.pop();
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
        return "AnimalDetailPage";
    }
}
registerNamedRoute(() => new AnimalDetailPage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/AnimalDetailPage", pageFullPath: "entry/src/main/ets/pages/AnimalDetailPage", integratedHsp: "false", moduleType: "followWithHap" });
