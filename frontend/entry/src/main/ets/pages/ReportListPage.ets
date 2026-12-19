// 我的上报记录
import { promptAction } from '@kit.ArkUI';
import { httpGet, fullUrl } from '../common/HttpUtil';
import { ReportItem } from '../common/Models';

@Entry
@Component
struct ReportListPage {
  @State list: ReportItem[] = []

  aboutToAppear(): void {
    httpGet('/api/report/mine').then((res) => {
      if (res.code === 200) {
        this.list = res.data as ReportItem[];
      } else {
        promptAction.showToast({ message: res.msg });
      }
    });
  }

  statusColor(s: string): string {
    if (s === '已完成') return '#2ea44f';
    if (s === '已接单') return '#e67e22';
    return '#8a8a8a';
  }

  build() {
    Column() {
      Row() { Text('我的上报记录').fontSize(18).fontWeight(FontWeight.Bold) }
        .width('100%').padding(16).justifyContent(FlexAlign.Start)

      if (this.list.length === 0) {
        Text('暂无上报记录').fontSize(14).fontColor('#b0b0b0').margin({ top: 60 })
      } else {
        List() {
          ForEach(this.list, (item: ReportItem) => {
            ListItem() {
              Row({ space: 10 }) {
                if (item.image !== '') {
                  Image(fullUrl(item.image)).width(64).height(64).borderRadius(6).objectFit(ImageFit.Cover)
                }
                Column({ space: 5 }) {
                  Row() {
                    Text(item.species).fontSize(15).fontWeight(FontWeight.Bold)
                    Blank()
                    Text(item.status).fontSize(12).fontColor(this.statusColor(item.status))
                  }.width('100%')
                  Text(item.location).fontSize(13).fontColor('#555')
                  Text(item.description).fontSize(12).fontColor('#888').maxLines(1)
                }.layoutWeight(1).alignItems(HorizontalAlign.Start)
              }
              .width('100%').padding(12).backgroundColor(Color.White).borderRadius(10)
              .margin({ left: 12, right: 12, bottom: 10 })
            }
          }, (item: ReportItem) => item.id.toString())
        }.width('100%').scrollBar(BarState.Off)
      }
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}