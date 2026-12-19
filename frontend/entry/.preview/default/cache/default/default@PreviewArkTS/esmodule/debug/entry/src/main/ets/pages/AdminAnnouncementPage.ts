if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface AdminAnnouncementPage_Params {
    list?: Announcement[];
    showForm?: boolean;
    editingId?: number;
    title?: string;
    content?: string;
    type?: string;
}
import promptAction from "@ohos:promptAction";
import { httpGet, httpPost, httpPut, httpDelete } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
import type { Announcement, ReqAnnouncement } from '../common/Models';
class AdminAnnouncementPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__list = new ObservedPropertyObjectPU([], this, "list");
        this.__showForm = new ObservedPropertySimplePU(false, this, "showForm");
        this.__editingId = new ObservedPropertySimplePU(0, this, "editingId");
        this.__title = new ObservedPropertySimplePU('', this, "title");
        this.__content = new ObservedPropertySimplePU('', this, "content");
        this.__type = new ObservedPropertySimplePU('领养须知', this, "type");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: AdminAnnouncementPage_Params) {
        if (params.list !== undefined) {
            this.list = params.list;
        }
        if (params.showForm !== undefined) {
            this.showForm = params.showForm;
        }
        if (params.editingId !== undefined) {
            this.editingId = params.editingId;
        }
        if (params.title !== undefined) {
            this.title = params.title;
        }
        if (params.content !== undefined) {
            this.content = params.content;
        }
        if (params.type !== undefined) {
            this.type = params.type;
        }
    }
    updateStateVars(params: AdminAnnouncementPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__list.purgeDependencyOnElmtId(rmElmtId);
        this.__showForm.purgeDependencyOnElmtId(rmElmtId);
        this.__editingId.purgeDependencyOnElmtId(rmElmtId);
        this.__title.purgeDependencyOnElmtId(rmElmtId);
        this.__content.purgeDependencyOnElmtId(rmElmtId);
        this.__type.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__list.aboutToBeDeleted();
        this.__showForm.aboutToBeDeleted();
        this.__editingId.aboutToBeDeleted();
        this.__title.aboutToBeDeleted();
        this.__content.aboutToBeDeleted();
        this.__type.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __list: ObservedPropertyObjectPU<Announcement[]>;
    get list() {
        return this.__list.get();
    }
    set list(newValue: Announcement[]) {
        this.__list.set(newValue);
    }
    private __showForm: ObservedPropertySimplePU<boolean>;
    get showForm() {
        return this.__showForm.get();
    }
    set showForm(newValue: boolean) {
        this.__showForm.set(newValue);
    }
    private __editingId: ObservedPropertySimplePU<number>;
    get editingId() {
        return this.__editingId.get();
    }
    set editingId(newValue: number) {
        this.__editingId.set(newValue);
    }
    private __title: ObservedPropertySimplePU<string>;
    get title() {
        return this.__title.get();
    }
    set title(newValue: string) {
        this.__title.set(newValue);
    }
    private __content: ObservedPropertySimplePU<string>;
    get content() {
        return this.__content.get();
    }
    set content(newValue: string) {
        this.__content.set(newValue);
    }
    private __type: ObservedPropertySimplePU<string>;
    get type() {
        return this.__type.get();
    }
    set type(newValue: string) {
        this.__type.set(newValue);
    }
    aboutToAppear(): void {
        this.load();
    }
    load(): void {
        httpGet('/api/announcement').then((res) => {
            if (res.code === 200) {
                this.list = res.data as Announcement[];
            }
        });
    }
    resetForm(): void {
        this.title = '';
        this.content = '';
        this.type = '领养须知';
        this.editingId = 0;
    }
    save(): void {
        if (this.title === '') {
            promptAction.showToast({ message: '请填写标题' });
            return;
        }
        const body: ReqAnnouncement = { title: this.title, content: this.content, type: this.type };
        const p = this.editingId === 0
            ? httpPost('/api/announcement', body)
            : httpPut('/api/announcement/' + this.editingId, body);
        p.then((res) => {
            if (res.code === 200) {
                promptAction.showToast({ message: '保存成功' });
                this.showForm = false;
                this.resetForm();
                this.load();
            }
            else {
                promptAction.showToast({ message: res.msg });
            }
        });
    }
    edit(item: Announcement): void {
        this.editingId = item.id;
        this.title = item.title;
        this.content = item.content;
        this.type = item.type;
        this.showForm = true;
    }
    remove(id: number): void {
        httpDelete('/api/announcement/' + id).then((res) => {
            promptAction.showToast({ message: '已删除' });
            this.load();
        });
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(72:5)", "entry");
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(73:7)", "entry");
            Row.width('100%');
            Row.padding(12);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('公告管理');
            Text.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(74:9)", "entry");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
            Blank.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(75:9)", "entry");
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel(this.showForm ? '收起' : '新增公告');
            Button.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(76:9)", "entry");
            Button.fontSize(13);
            Button.height(34);
            Button.onClick(() => {
                if (!this.showForm) {
                    this.resetForm();
                }
                this.showForm = !this.showForm;
            });
        }, Button);
        Button.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.showForm) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 10 });
                        Column.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(84:9)", "entry");
                        Column.width('100%');
                        Column.alignItems(HorizontalAlign.Center);
                        Column.margin({ bottom: 10 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 10 });
                        Row.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(85:11)", "entry");
                        Row.width('92%');
                        Row.justifyContent(FlexAlign.Start);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const t = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(t);
                                Text.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(87:15)", "entry");
                                Text.fontSize(13);
                                Text.fontColor(this.type === t ? '#fff' : '#444');
                                Text.padding({ left: 12, right: 12, top: 5, bottom: 5 });
                                Text.backgroundColor(this.type === t ? '#5a7bd6' : '#eee');
                                Text.borderRadius(12);
                                Text.onClick(() => { this.type = t; });
                            }, Text);
                            Text.pop();
                        };
                        this.forEachUpdateFunction(elmtId, ['领养须知', '救助通知'], forEachItemGenFunction);
                    }, ForEach);
                    ForEach.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TextInput.create({ placeholder: '标题', text: this.title });
                        TextInput.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(93:11)", "entry");
                        TextInput.width('92%');
                        TextInput.height(40);
                        TextInput.onChange((v: string) => { this.title = v; });
                    }, TextInput);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TextArea.create({ placeholder: '内容', text: this.content });
                        TextArea.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(95:11)", "entry");
                        TextArea.width('92%');
                        TextArea.height(70);
                        TextArea.onChange((v: string) => { this.content = v; });
                    }, TextArea);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Button.createWithLabel('保存公告');
                        Button.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(97:11)", "entry");
                        Button.width('92%');
                        Button.height(40);
                        Button.onClick(() => { this.save(); });
                    }, Button);
                    Button.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create();
            List.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(101:7)", "entry");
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
                        ListItem.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(103:11)", "entry");
                    };
                    const deepRenderFunction = (elmtId, isInitialRender) => {
                        itemCreation(elmtId, isInitialRender);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Column.create({ space: 5 });
                            Column.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(104:13)", "entry");
                            Column.width('100%');
                            Column.padding(12);
                            Column.backgroundColor(Color.White);
                            Column.borderRadius(10);
                            Column.margin({ left: 12, right: 12, bottom: 10 });
                        }, Column);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Row.create();
                            Row.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(105:15)", "entry");
                            Row.width('100%');
                        }, Row);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item.title);
                            Text.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(106:17)", "entry");
                            Text.fontSize(15);
                            Text.fontWeight(FontWeight.Bold);
                        }, Text);
                        Text.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item.type);
                            Text.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(107:17)", "entry");
                            Text.fontSize(11);
                            Text.fontColor('#5a7bd6');
                        }, Text);
                        Text.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Blank.create();
                            Blank.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(108:17)", "entry");
                        }, Blank);
                        Blank.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create('编辑');
                            Text.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(109:17)", "entry");
                            Text.fontSize(13);
                            Text.fontColor('#5a7bd6');
                            Text.onClick(() => { this.edit(item); });
                        }, Text);
                        Text.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create('删除');
                            Text.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(111:17)", "entry");
                            Text.fontSize(13);
                            Text.fontColor('#e74c3c');
                            Text.margin({ left: 12 });
                            Text.onClick(() => { this.remove(item.id); });
                        }, Text);
                        Text.pop();
                        Row.pop();
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item.content);
                            Text.debugLine("entry/src/main/ets/pages/AdminAnnouncementPage.ets(114:15)", "entry");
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
            this.forEachUpdateFunction(elmtId, this.list, forEachItemGenFunction, (item: Announcement) => item.id.toString(), false, false);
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
        return "AdminAnnouncementPage";
    }
}
registerNamedRoute(() => new AdminAnnouncementPage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/AdminAnnouncementPage", pageFullPath: "entry/src/main/ets/pages/AdminAnnouncementPage", integratedHsp: "false", moduleType: "followWithHap" });
