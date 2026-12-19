// 管理员：动物档案审核
import { promptAction } from '@kit.ArkUI';
import { httpGet, httpPut, fullUrl } from '../common/HttpUtil';
import { Animal, ReqAuditNum } from '../common/Models';

@Entry
@Component
struct AdminAnimalPage {
  @State pending: Animal[] = []
  @State approved: Animal[] = []

  aboutToAppear(): void {
    this.load();
  }

  load(): void {
    httpGet('/api/animal/pending').then((res) => {
      if (res.code === 200) {
        this.pending = res.data as Animal[];
      }
    });
    httpGet('/api/animal').then((res) => {
      if (res.code === 200) {
        this.approved = res.data as Animal[];
      }
    });
  }

  audit(id: number, audit: number): void {
    httpPut('/api/animal/' + id + '/audit', { audit: audit } as ReqAuditNum).then((res) => {
      promptAction.showToast({ message: audit === 1 ? '已通过' : '已下架' });
      this.load();
    });
  }

  build() {
    Scroll() {
      Column() {
        Text('待审核档案').fontSize(16).fontWeight(FontWeight.Bold).width('94%').textAlign(TextAlign.Start)
          .padding({ top: 12, bottom: 6 })
        if (this.pending.length === 0) {
          Text('暂无待审核档案').fontSize(13).fontColor('#b0b0b0').margin({ top: 10 })
        } else {
          ForEach(this.pending, (item: Animal) => {
            Column({ space: 6 }) {
              Row({ space: 10 }) {
                Image(fullUrl(item.photos.split(',')[0])).width(60).height(60).borderRadius(6).objectFit(ImageFit.Cover)
                Column({ space: 3 }) {
                  Text(item.name + ' · ' + item.species).fontSize(15).fontWeight(FontWeight.Bold)
                  Text(item.rescueLocation).fontSize(12).fontColor('#888')
                }.alignItems(HorizontalAlign.Start).layoutWeight(1)
              }.width('100%')
              Row({ space: 10 }) {
                Button('通过').fontSize(13).height(32).backgroundColor('#2ea44f')
                  .onClick(() => { this.audit(item.id, 1); })
                Button('下架').fontSize(13).height(32).backgroundColor('#e74c3c')
                  .onClick(() => { this.audit(item.id, 2); })
              }.width('100%').justifyContent(FlexAlign.End)
            }
            .width('94%').padding(12).backgroundColor(Color.White).borderRadius(10).margin({ bottom: 8 })
          }, (item: Animal) => item.id.toString())
        }

        Text('已上架档案（可下架违规内容）').fontSize(16).fontWeight(FontWeight.Bold).width('94%').textAlign(TextAlign.Start)
          .padding({ top: 12, bottom: 6 })
        ForEach(this.approved, (item: Animal) => {
          Column({ space: 6 }) {
            Row({ space: 10 }) {
              Image(fullUrl(item.photos.split(',')[0])).width(60).height(60).borderRadius(6).objectFit(ImageFit.Cover)
              Column({ space: 3 }) {
                Text(item.name + ' · ' + item.species + ' · ' + item.status).fontSize(15).fontWeight(FontWeight.Bold)
                Text(item.rescueLocation).fontSize(12).fontColor('#888')
              }.alignItems(HorizontalAlign.Start).layoutWeight(1)
              Button('下架').fontSize(12).height(30).backgroundColor('#e67e22')
                .onClick(() => { this.audit(item.id, 2); })
            }.width('100%')
          }
          .width('94%').padding(12).backgroundColor(Color.White).borderRadius(10).margin({ bottom: 8 })
        }, (item: Animal) => item.id.toString())
      }
      .width('100%').alignItems(HorizontalAlign.Center).padding({ bottom: 20 })
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
    .scrollBar(BarState.Off)
  }
}