// 养宠科普列表
import { router, promptAction } from '@kit.ArkUI';
import { httpGet } from '../common/HttpUtil';
import { Knowledge } from '../common/Models';

@Entry
@Component
struct KnowledgePage {
  @State list: Knowledge[] = []

  aboutToAppear(): void {
    httpGet('/api/knowledge').then((res) => {
      if (res.code === 200) {
        this.list = res.data as Knowledge[];
      } else {
        promptAction.showToast({ message: res.msg });
      }
    });
  }

  build() {
    Column() {
      Row() { Text('养宠科普').fontSize(18).fontWeight(FontWeight.Bold) }
        .width('100%').padding(16).justifyContent(FlexAlign.Start)

      List() {
        ForEach(this.list, (item: Knowledge) => {
          ListItem() {
            Column({ space: 6 }) {
              Row() {
                Text(item.title).fontSize(16).fontWeight(FontWeight.Bold)
                Blank()
                Text(item.category).fontSize(12).fontColor('#ffffff')
                  .backgroundColor('#5a7bd6').padding({ left: 8, right: 8, top: 2, bottom: 2 }).borderRadius(8)
              }.width('100%')
              Text(item.content).fontSize(13).fontColor('#666').maxLines(2)
                .textOverflow({ overflow: TextOverflow.Ellipsis })
            }
            .width('100%').padding(12).backgroundColor(Color.White).borderRadius(10)
            .margin({ left: 12, right: 12, bottom: 10 })
            .onClick(() => { router.pushUrl({ url: 'pages/KnowledgeDetailPage', params: { id: item.id } }); })
          }
        }, (item: Knowledge) => item.id.toString())
      }.width('100%').scrollBar(BarState.Off)
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}