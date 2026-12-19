if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface VolunteerAnimalPage_Params {
    list?: Animal[];
    showForm?: boolean;
    name?: string;
    species?: string;
    age?: string;
    gender?: string;
    furColor?: string;
    personality?: string;
    rescueLocation?: string;
    vaccine?: boolean;
    deworming?: boolean;
    neutered?: boolean;
    description?: string;
    photos?: string[];
    status?: string;
}
import promptAction from "@ohos:promptAction";
import { httpGet, httpPost, httpPut, fullUrl } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { Animal, ReqAnimal, ReqAnimalStatus } from '../common/Models';
import { pickAndUpload } from "@normalized:N&&&entry/src/main/ets/common/PhotoUtil&";
class VolunteerAnimalPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__list = new ObservedPropertyObjectPU([], this, "list");
        this.__showForm = new ObservedPropertySimplePU(false
        // 表单字段
        , this, "showForm");
        this.__name = new ObservedPropertySimplePU('', this, "name");
        this.__species = new ObservedPropertySimplePU('猫', this, "species");
        this.__age = new ObservedPropertySimplePU('', this, "age");
        this.__gender = new ObservedPropertySimplePU('公', this, "gender");
        this.__furColor = new ObservedPropertySimplePU('', this, "furColor");
        this.__personality = new ObservedPropertySimplePU('', this, "personality");
        this.__rescueLocation = new ObservedPropertySimplePU('', this, "rescueLocation");
        this.__vaccine = new ObservedPropertySimplePU(false, this, "vaccine");
        this.__deworming = new ObservedPropertySimplePU(false, this, "deworming");
        this.__neutered = new ObservedPropertySimplePU(false, this, "neutered");
        this.__description = new ObservedPropertySimplePU('', this, "description");
        this.__photos = new ObservedPropertyObjectPU([], this, "photos");
        this.__status = new ObservedPropertySimplePU('待领养', this, "status");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: VolunteerAnimalPage_Params) {
        if (params.list !== undefined) {
            this.list = params.list;
        }
        if (params.showForm !== undefined) {
            this.showForm = params.showForm;
        }
        if (params.name !== undefined) {
            this.name = params.name;
        }
        if (params.species !== undefined) {
            this.species = params.species;
        }
        if (params.age !== undefined) {
            this.age = params.age;
        }
        if (params.gender !== undefined) {
            this.gender = params.gender;
        }
        if (params.furColor !== undefined) {
            this.furColor = params.furColor;
        }
        if (params.personality !== undefined) {
            this.personality = params.personality;
        }
        if (params.rescueLocation !== undefined) {
            this.rescueLocation = params.rescueLocation;
        }
        if (params.vaccine !== undefined) {
            this.vaccine = params.vaccine;
        }
        if (params.deworming !== undefined) {
            this.deworming = params.deworming;
        }
        if (params.neutered !== undefined) {
            this.neutered = params.neutered;
        }
        if (params.description !== undefined) {
            this.description = params.description;
        }
        if (params.photos !== undefined) {
            this.photos = params.photos;
        }
        if (params.status !== undefined) {
            this.status = params.status;
        }
    }
    updateStateVars(params: VolunteerAnimalPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__list.purgeDependencyOnElmtId(rmElmtId);
        this.__showForm.purgeDependencyOnElmtId(rmElmtId);
        this.__name.purgeDependencyOnElmtId(rmElmtId);
        this.__species.purgeDependencyOnElmtId(rmElmtId);
        this.__age.purgeDependencyOnElmtId(rmElmtId);
        this.__gender.purgeDependencyOnElmtId(rmElmtId);
        this.__furColor.purgeDependencyOnElmtId(rmElmtId);
        this.__personality.purgeDependencyOnElmtId(rmElmtId);
        this.__rescueLocation.purgeDependencyOnElmtId(rmElmtId);
        this.__vaccine.purgeDependencyOnElmtId(rmElmtId);
        this.__deworming.purgeDependencyOnElmtId(rmElmtId);
        this.__neutered.purgeDependencyOnElmtId(rmElmtId);
        this.__description.purgeDependencyOnElmtId(rmElmtId);
        this.__photos.purgeDependencyOnElmtId(rmElmtId);
        this.__status.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__list.aboutToBeDeleted();
        this.__showForm.aboutToBeDeleted();
        this.__name.aboutToBeDeleted();
        this.__species.aboutToBeDeleted();
        this.__age.aboutToBeDeleted();
        this.__gender.aboutToBeDeleted();
        this.__furColor.aboutToBeDeleted();
        this.__personality.aboutToBeDeleted();
        this.__rescueLocation.aboutToBeDeleted();
        this.__vaccine.aboutToBeDeleted();
        this.__deworming.aboutToBeDeleted();
        this.__neutered.aboutToBeDeleted();
        this.__description.aboutToBeDeleted();
        this.__photos.aboutToBeDeleted();
        this.__status.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __list: ObservedPropertyObjectPU<Animal[]>;
    get list() {
        return this.__list.get();
    }
    set list(newValue: Animal[]) {
        this.__list.set(newValue);
    }
    private __showForm: ObservedPropertySimplePU<boolean>;
    get showForm() {
        return this.__showForm.get();
    }
    set showForm(newValue: boolean) {
        this.__showForm.set(newValue);
    }
    // 表单字段
    private __name: ObservedPropertySimplePU<string>;
    get name() {
        return this.__name.get();
    }
    set name(newValue: string) {
        this.__name.set(newValue);
    }
    private __species: ObservedPropertySimplePU<string>;
    get species() {
        return this.__species.get();
    }
    set species(newValue: string) {
        this.__species.set(newValue);
    }
    private __age: ObservedPropertySimplePU<string>;
    get age() {
        return this.__age.get();
    }
    set age(newValue: string) {
        this.__age.set(newValue);
    }
    private __gender: ObservedPropertySimplePU<string>;
    get gender() {
        return this.__gender.get();
    }
    set gender(newValue: string) {
        this.__gender.set(newValue);
    }
    private __furColor: ObservedPropertySimplePU<string>;
    get furColor() {
        return this.__furColor.get();
    }
    set furColor(newValue: string) {
        this.__furColor.set(newValue);
    }
    private __personality: ObservedPropertySimplePU<string>;
    get personality() {
        return this.__personality.get();
    }
    set personality(newValue: string) {
        this.__personality.set(newValue);
    }
    private __rescueLocation: ObservedPropertySimplePU<string>;
    get rescueLocation() {
        return this.__rescueLocation.get();
    }
    set rescueLocation(newValue: string) {
        this.__rescueLocation.set(newValue);
    }
    private __vaccine: ObservedPropertySimplePU<boolean>;
    get vaccine() {
        return this.__vaccine.get();
    }
    set vaccine(newValue: boolean) {
        this.__vaccine.set(newValue);
    }
    private __deworming: ObservedPropertySimplePU<boolean>;
    get deworming() {
        return this.__deworming.get();
    }
    set deworming(newValue: boolean) {
        this.__deworming.set(newValue);
    }
    private __neutered: ObservedPropertySimplePU<boolean>;
    get neutered() {
        return this.__neutered.get();
    }
    set neutered(newValue: boolean) {
        this.__neutered.set(newValue);
    }
    private __description: ObservedPropertySimplePU<string>;
    get description() {
        return this.__description.get();
    }
    set description(newValue: string) {
        this.__description.set(newValue);
    }
    private __photos: ObservedPropertyObjectPU<string[]>;
    get photos() {
        return this.__photos.get();
    }
    set photos(newValue: string[]) {
        this.__photos.set(newValue);
    }
    private __status: ObservedPropertySimplePU<string>;
    get status() {
        return this.__status.get();
    }
    set status(newValue: string) {
        this.__status.set(newValue);
    }
    aboutToAppear(): void {
        this.load();
    }
    load(): void {
        httpGet('/api/animal/mine').then((res) => {
            if (res.code === 200) {
                this.list = res.data as Animal[];
            }
        });
    }
    addPhoto(): void {
        pickAndUpload().then((url: string) => {
            if (this.photos.length < 4) {
                this.photos.push(url);
                this.photos = this.photos.slice(0);
            }
            else {
                promptAction.showToast({ message: '最多 4 张' });
            }
        }).catch((err: Error) => {
            promptAction.showToast({ message: '未选择图片' });
        });
    }
    submit(): void {
        if (this.name === '') {
            promptAction.showToast({ message: '请填写动物名字' });
            return;
        }
        httpPost('/api/animal', {
            name: this.name, species: this.species, age: this.age, gender: this.gender,
            furColor: this.furColor, personality: this.personality, rescueLocation: this.rescueLocation,
            vaccine: this.vaccine ? 1 : 0, deworming: this.deworming ? 1 : 0, neutered: this.neutered ? 1 : 0,
            description: this.description, status: this.status, photos: this.photos.join(',')
        } as ReqAnimal).then((res) => {
            if (res.code === 200) {
                promptAction.showToast({ message: '已新增，等待管理员审核' });
                this.showForm = false;
                this.load();
            }
            else {
                promptAction.showToast({ message: res.msg });
            }
        });
    }
    changeStatus(item: Animal): void {
        const next: string = item.status === '救助中' ? '待领养' : (item.status === '待领养' ? '已领养' : '待领养');
        httpPut('/api/animal/' + item.id + '/status', { status: next } as ReqAnimalStatus).then((res) => {
            promptAction.showToast({ message: '状态已改为：' + next });
            this.load();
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
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(89:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(90:7)", "entry");
            Row.width('100%');
            Row.padding(12);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('动物档案管理');
            Text.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(91:9)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(92:9)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel(this.showForm ? '收起' : '新增档案');
            Button.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(93:9)", "entry");
            Button.fontSize(13);
            Button.height(34);
            Button.onClick(() => { this.showForm = !this.showForm; });
        }, Button);
        Button.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 新增档案表单
            if (this.showForm) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Scroll.create();
                        Scroll.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(99:9)", "entry");
                        Scroll.width('100%');
                        Scroll.height('40%');
                        Scroll.scrollBar(BarState.Off);
                    }, Scroll);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 10 });
                        Column.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(100:11)", "entry");
                        Column.width('100%');
                        Column.alignItems(HorizontalAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TextInput.create({ placeholder: '名字', text: this.name });
                        TextInput.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(101:13)", "entry");
                        TextInput.width('92%');
                        TextInput.height(40);
                        TextInput.onChange((v: string) => { this.name = v; });
                    }, TextInput);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 12 });
                        Row.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(103:13)", "entry");
                        Row.width('92%');
                        Row.justifyContent(FlexAlign.Start);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const s = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(s);
                                Text.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(105:17)", "entry");
                                Text.fontSize(14);
                                Text.fontColor(this.species === s ? '#fff' : '#444');
                                Text.padding({ left: 16, right: 16, top: 6, bottom: 6 });
                                Text.backgroundColor(this.species === s ? '#5a7bd6' : '#eee');
                                Text.borderRadius(14);
                                Text.onClick(() => { this.species = s; });
                            }, Text);
                            Text.pop();
                        };
                        this.forEachUpdateFunction(elmtId, ['猫', '狗'], forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('性别：');
                        Text.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(110:15)", "entry");
                        Text.fontSize(14);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const g = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(g);
                                Text.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(112:17)", "entry");
                                Text.fontSize(14);
                                Text.fontColor(this.gender === g ? '#fff' : '#555');
                                Text.backgroundColor(this.gender === g ? '#5a7bd6' : '#eee');
                                Text.padding(6);
                                Text.borderRadius(12);
                                Text.onClick(() => { this.gender = g; });
                            }, Text);
                            Text.pop();
                        };
                        this.forEachUpdateFunction(elmtId, ['公', '母'], forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TextInput.create({ placeholder: '年龄（如：约2岁）', text: this.age });
                        TextInput.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(117:13)", "entry");
                        TextInput.width('92%');
                        TextInput.height(40);
                        TextInput.onChange((v: string) => { this.age = v; });
                    }, TextInput);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TextInput.create({ placeholder: '毛色', text: this.furColor });
                        TextInput.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(119:13)", "entry");
                        TextInput.width('92%');
                        TextInput.height(40);
                        TextInput.onChange((v: string) => { this.furColor = v; });
                    }, TextInput);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TextInput.create({ placeholder: '性格', text: this.personality });
                        TextInput.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(121:13)", "entry");
                        TextInput.width('92%');
                        TextInput.height(40);
                        TextInput.onChange((v: string) => { this.personality = v; });
                    }, TextInput);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TextInput.create({ placeholder: '救助地点', text: this.rescueLocation });
                        TextInput.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(123:13)", "entry");
                        TextInput.width('92%');
                        TextInput.height(40);
                        TextInput.onChange((v: string) => { this.rescueLocation = v; });
                    }, TextInput);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TextInput.create({ placeholder: '状态（救助中/待领养/已领养）', text: this.status });
                        TextInput.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(125:13)", "entry");
                        TextInput.width('92%');
                        TextInput.height(40);
                        TextInput.onChange((v: string) => { this.status = v; });
                    }, TextInput);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TextArea.create({ placeholder: '描述', text: this.description });
                        TextArea.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(127:13)", "entry");
                        TextArea.width('92%');
                        TextArea.height(70);
                        TextArea.onChange((v: string) => { this.description = v; });
                    }, TextArea);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 16 });
                        Row.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(130:13)", "entry");
                        Row.width('92%');
                        Row.justifyContent(FlexAlign.Start);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 4 });
                        Row.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(131:15)", "entry");
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Checkbox.create();
                        Checkbox.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(132:17)", "entry");
                        Checkbox.select(this.vaccine);
                        Checkbox.onChange((v: boolean) => { this.vaccine = v; });
                    }, Checkbox);
                    Checkbox.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('已疫苗');
                        Text.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(133:17)", "entry");
                        Text.fontSize(13);
                    }, Text);
                    Text.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 4 });
                        Row.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(135:15)", "entry");
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Checkbox.create();
                        Checkbox.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(136:17)", "entry");
                        Checkbox.select(this.deworming);
                        Checkbox.onChange((v: boolean) => { this.deworming = v; });
                    }, Checkbox);
                    Checkbox.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('已驱虫');
                        Text.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(137:17)", "entry");
                        Text.fontSize(13);
                    }, Text);
                    Text.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 4 });
                        Row.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(139:15)", "entry");
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Checkbox.create();
                        Checkbox.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(140:17)", "entry");
                        Checkbox.select(this.neutered);
                        Checkbox.onChange((v: boolean) => { this.neutered = v; });
                    }, Checkbox);
                    Checkbox.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('已绝育');
                        Text.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(141:17)", "entry");
                        Text.fontSize(13);
                    }, Text);
                    Text.pop();
                    Row.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 照片
                        Column.create({ space: 6 });
                        Column.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(146:13)", "entry");
                        // 照片
                        Column.width('92%');
                        // 照片
                        Column.alignItems(HorizontalAlign.Start);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 6 });
                        Row.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(147:15)", "entry");
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = (_item, index: number) => {
                            const p = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create(fullUrl(p));
                                Image.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(149:19)", "entry");
                                Image.width(70);
                                Image.height(70);
                                Image.borderRadius(6);
                                Image.objectFit(ImageFit.Cover);
                            }, Image);
                        };
                        this.forEachUpdateFunction(elmtId, this.photos, forEachItemGenFunction, (p: string) => p, true, false);
                    }, ForEach);
                    ForEach.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('添加照片');
                        Button.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(152:15)", "entry");
                        Button.fontSize(13);
                        Button.height(32);
                        Button.onClick(() => { this.addPhoto(); });
                    }, Button);
                    Button.pop();
                    // 照片
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('提交档案');
                        Button.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(155:13)", "entry");
                        Button.width('92%');
                        Button.height(42);
                        Button.onClick(() => { this.submit(); });
                        Button.padding({ bottom: 20 });
                    }, Button);
                    Button.pop();
                    Column.pop();
                    Scroll.pop();
                });
            }
            // 档案列表
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 档案列表
            List.create();
            List.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(163:7)", "entry");
            // 档案列表
            List.width('100%');
            // 档案列表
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
                        ListItem.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(165:11)", "entry");
                    };
                    const deepRenderFunction = (elmtId, isInitialRender) => {
                        itemCreation(elmtId, isInitialRender);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Row.create({ space: 10 });
                            Row.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(166:13)", "entry");
                            Row.width('100%');
                            Row.padding(10);
                            Row.backgroundColor(Color.White);
                            Row.borderRadius(10);
                            Row.margin({ left: 12, right: 12, bottom: 10 });
                        }, Row);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Image.create(fullUrl(item.photos.split(',')[0]));
                            Image.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(167:15)", "entry");
                            Image.width(60);
                            Image.height(60);
                            Image.borderRadius(6);
                            Image.objectFit(ImageFit.Cover);
                        }, Image);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Column.create({ space: 3 });
                            Column.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(168:15)", "entry");
                            Column.alignItems(HorizontalAlign.Start);
                            Column.layoutWeight(1);
                        }, Column);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item.name + ' · ' + item.species);
                            Text.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(169:17)", "entry");
                            Text.fontSize(15);
                            Text.fontWeight(FontWeight.Bold);
                        }, Text);
                        Text.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item.status);
                            Text.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(170:17)", "entry");
                            Text.fontSize(12);
                            Text.fontColor(this.statusColor(item.status));
                        }, Text);
                        Text.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            If.create();
                            if (item.auditStatus === 0) {
                                this.ifElseBranchUpdateFunction(0, () => {
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create('待审核');
                                        Text.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(172:19)", "entry");
                                        Text.fontSize(11);
                                        Text.fontColor('#e67e22');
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
                        Column.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Button.createWithLabel('改状态');
                            Button.debugLine("entry/src/main/ets/pages/VolunteerAnimalPage.ets(175:15)", "entry");
                            Button.fontSize(12);
                            Button.height(30);
                            Button.backgroundColor('#5a7bd6');
                            Button.onClick(() => { this.changeStatus(item); });
                        }, Button);
                        Button.pop();
                        Row.pop();
                        ListItem.pop();
                    };
                    this.observeComponentCreation2(itemCreation2, ListItem);
                    ListItem.pop();
                }
            };
            this.forEachUpdateFunction(elmtId, this.list, forEachItemGenFunction, (item: Animal) => item.id.toString(), false, false);
        }, ForEach);
        ForEach.pop();
        // 档案列表
        List.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "VolunteerAnimalPage";
    }
}
registerNamedRoute(() => new VolunteerAnimalPage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/VolunteerAnimalPage", pageFullPath: "entry/src/main/ets/pages/VolunteerAnimalPage", integratedHsp: "false", moduleType: "followWithHap" });
