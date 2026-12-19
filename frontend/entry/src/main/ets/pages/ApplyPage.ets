// 领养申请表
import { router, promptAction } from '@kit.ArkUI';
import { httpPost } from '../common/HttpUtil';
import { ReqApply } from '../common/Models';

@Entry
@Component
struct ApplyPage {
  @State animalId: number = 0
  @State animalName: string = ''
  @State dormitory: string = ''
  @State experience: string = ''
  @State promise: boolean = true

  aboutToAppear(): void {
    const params = router.getParams() as Record<string, Object>;
    this.animalId = Number(params['animalId']);
    this.animalName = params['animalName'] as string;
  }

  submit(): void {
    if (this.dormitory === '') {
      promptAction.showToast({ message: '请填写居住/宿舍情况' });
      return;
    }
    if (this.experience === '') {
      promptAction.showToast({ message: '请填写养宠经验' });
      return;
    }
    httpPost('/api/adoption', {
      animalId: this.animalId,
      dormitory: this.dormitory,
      experience: this.experience,
      promise: this.promise ? 1 : 0
    } as ReqApply).then((res) => {
      if (res.code === 200) {
        promptAction.showToast({ message: '领养申请已提交，等待审核' });
        router.back();
      } else {
        promptAction.showToast({ message: res.msg });
      }
    }).catch((err: Error) => {
      promptAction.showToast({ message: '网络错误' });
    });
  }

  build() {
    Column() {
      Row() {
        Text('申请领养 ' + this.animalName).fontSize(18).fontWeight(FontWeight.Bold)
      }.width('100%').padding(16).justifyContent(FlexAlign.Start)

      Scroll() {
        Column({ space: 12 }) {
          Text('请如实填写以下信息，志愿者将根据情况进行审核。').fontSize(12).fontColor('#8a8a8a').width('92%')

          TextInput({ placeholder: '宿舍/居住情况（如：3号楼单人间，已征得舍友同意）' })
            .width('92%').height(44)
            .onChange((v: string) => { this.dormitory = v; })

          TextArea({ placeholder: '养宠经验（如：曾养过猫两年）' })
            .width('92%').height(90)
            .onChange((v: string) => { this.experience = v; })

          Row() {
            Checkbox().select(this.promise)
              .onChange((v: boolean) => { this.promise = v; })
            Text('我承诺：领养后不弃养、不虐待，负责到底').fontSize(14)
          }.width('92%').justifyContent(FlexAlign.Start)

          Button('提交申请').width('92%').height(46).fontSize(17)
            .onClick(() => { this.submit(); })
        }
        .width('100%').alignItems(HorizontalAlign.Center).padding({ bottom: 20 })
      }
      .width('100%').scrollBar(BarState.Off)
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}