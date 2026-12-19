if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface AdminStatsPage_Params {
    stats?: Record<string, number>;
}
import promptAction from "@ohos:promptAction";
import { httpGet } from "@normalized:N&&&entry/src/main/ets/common/HttpUtil&";
class AdminStatsPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__stats = new ObservedPropertyObjectPU({}, this, "stats");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: AdminStatsPage_Params) {
        if (params.stats !== undefined) {
            this.stats = params.stats;
        }
    }
    updateStateVars(params: AdminStatsPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__stats.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__stats.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __stats: ObservedPropertyObjectPU<Record<string, number>>;
    get stats() {
        return this.__stats.get();
    }
    set stats(newValue: Record<string, number>) {
        this.__stats.set(newValue);
    }
    aboutToAppear(): void {
        httpGet('/api/stats').then((res) => {
            if (res.code === 200) {
                this.stats = res.data as Record<string, number>;
            }
            else {
                promptAction.showToast({ message: res.msg });
            }
        });
    }
    statCard(title: string, value: number, color: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.layoutWeight(1);
            Column.padding(14);
            Column.backgroundColor(Color.White);
            Column.borderRadius(10);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(value + '');
            Text.fontSize(26);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(color);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.fontSize(13);
            Text.fontColor('#666');
        }, Text);
        Text.pop();
        Column.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.height('100%');
            Column.backgroundColor('#f5f7fb');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.padding(16);
            Row.justifyContent(FlexAlign.Start);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('平台数据统计');
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.width('100%');
            Scroll.scrollBar(BarState.Off);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.width('100%');
            Column.alignItems(HorizontalAlign.Center);
            Column.padding({ top: 4, bottom: 20 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.width('94%');
        }, Row);
        this.statCard.bind(this)('本月上报', this.stats['monthReport'] ?? 0, '#e67e22');
        this.statCard.bind(this)('成功领养', this.stats['adopted'] ?? 0, '#2ea44f');
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.width('94%');
        }, Row);
        this.statCard.bind(this)('待领养动物', this.stats['adoptable'] ?? 0, '#5a7bd6');
        this.statCard.bind(this)('动物总数', this.stats['totalAnimal'] ?? 0, '#8a6d3b');
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.width('94%');
        }, Row);
        this.statCard.bind(this)('用户总数', this.stats['totalUser'] ?? 0, '#16a085');
        this.statCard.bind(this)('志愿者数', this.stats['totalVolunteer'] ?? 0, '#2c3e50');
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.width('94%');
        }, Row);
        this.statCard.bind(this)('待审档案', this.stats['pendingAnimal'] ?? 0, '#e74c3c');
        this.statCard.bind(this)('待审申请', this.stats['pendingAdoption'] ?? 0, '#f39c12');
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('待处理上报：' + (this.stats['pendingReport'] ?? 0));
            Text.fontSize(14);
            Text.width('94%');
            Text.padding(12);
            Text.backgroundColor(Color.White);
            Text.borderRadius(8);
        }, Text);
        Text.pop();
        Column.pop();
        Scroll.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "AdminStatsPage";
    }
}
registerNamedRoute(() => new AdminStatsPage(undefined, {}), "", { bundleName: "com.example.straypet", moduleName: "entry", pagePath: "pages/AdminStatsPage", pageFullPath: "entry/src/main/ets/pages/AdminStatsPage", integratedHsp: "false", moduleType: "followWithHap" });
