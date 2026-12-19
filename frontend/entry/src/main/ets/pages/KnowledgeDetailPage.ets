// 科普详情（含 Video 组件播放科普视频）
import { router, promptAction } from '@kit.ArkUI';
import { httpGet, fullUrl } from '../common/HttpUtil';
import { Knowledge } from '../common/Models';

@Entry
@Component
struct KnowledgeDetailPage {
  @State item: Knowledge | null = null

  aboutToAppear(): void {
    const params = router.getParams() as Record<string, Object>;
    const id: number = Number(params['id']);
    httpGet('/api/knowledge/' + id).then((res) => {
      if (res.code === 200) {
        this.item = res.data as Knowledge;
      } else {
        promptAction.showToast({ message: res.msg });
      }
    });
  }

  build() {
    Column() {
      if (this.item !== null) {
        // 科普视频（Video 组件，鸿蒙考点）
        if (this.item.videoUrl !== '') {
          Video({ src: fullUrl(this.item.videoUrl), previewUri: '' })
            .width('100%').height(220)
            .controls(true)
            .autoPlay(false)
        }
        Scroll() {
          Column({ space: 10 }) {
            Text(this.item.category).fontSize(13).fontColor('#5a7bd6').width('92%').textAlign(TextAlign.Start)
            Text(this.item.title).fontSize(22).fontWeight(FontWeight.Bold).width('92%').textAlign(TextAlign.Start)
            Text(this.item.content).fontSize(15).fontColor('#444').lineHeight(26).width('92%')
              .padding({ bottom: 20 })
          }
          .width('100%').alignItems(HorizontalAlign.Center).padding({ top: 12 })
        }.width('100%').scrollBar(BarState.Off)
      }
    }
    .width('100%').height('100%')
    .backgroundColor('#ffffff')
  }
}