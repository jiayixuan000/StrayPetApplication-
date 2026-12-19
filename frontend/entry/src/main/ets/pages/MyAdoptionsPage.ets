// 我的领养申请
import { promptAction } from '@kit.ArkUI';
import { httpGet } from '../common/HttpUtil';
import { Adoption } from '../common/Models';

@Entry
@Component
struct MyAdoptionsPage {
  @State list: Adoption[] = []

  aboutToAppear(): void {
    httpGet('/api/adoption/mine').then((res) => {
      if (res.code === 200) {
        this.list = res.data as Adoption[];
      } else {
        promptAction.showToast({ message: res.msg });
      }
    });
  }

  statusColor(s: string): string {
    if (s === '通过') return '#2ea44f';
    if (s === '驳回') return '#e74c3c';
    return '#e67e22';
  }

  build() {
    Column() {
      Row() { Text('我的领养申请').fontSize(18).fontWeight(FontWeight.Bold) }
        .width('100%').padding(16).justifyContent(FlexAlign.Start)

      if (this.list.length === 0) {
        Text('暂无领养申请').fontSize(14).fontColor('#b0b0b0').margin({ top: 60 })
      } else {
        List() {
          ForEach(this.list, (item: Adoption) => {
            ListItem() {
              Column({ space: 6 }) {
                Row() {
                  Text('动物ID：' + item.animalId).fontSize(15).fontWeight(FontWeight.Bold)
                  Blank()
                  Text(item.status).fontSize(13).fontColor(this.statusColor(item.status))
                }.width('100%')
                Text('居住情况：' + item.dormitory).fontSize(13).fontColor('#555')
                Text('养宠经验：' + item.experience).fontSize(13).fontColor('#555').maxLines(2)
                if (item.status === '驳回') {
                  Text('驳回理由：' + (item.rejectReason === null ? '未说明' : item.rejectReason))
                    .fontSize(13).fontColor('#e74c3c')
                }
              }
              .width('100%').padding(12).backgroundColor(Color.White).borderRadius(10)
              .margin({ left: 12, right: 12, bottom: 10 })
            }
          }, (s: Adoption) => s.id.toString())
        }.width('100%').scrollBar(BarState.Off)
      }
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}