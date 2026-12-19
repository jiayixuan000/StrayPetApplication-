// 上报 Tab：流浪动物上报表单
import { router, promptAction } from '@kit.ArkUI';
import { httpGet, httpPost } from '../../common/HttpUtil';
import { fullUrl } from '../../common/HttpUtil';
import { pickAndUpload } from '../../common/PhotoUtil';
import { ReqReportBody } from '../../common/Models';

@Component
export struct ReportContent {
  @State species: string = '猫'
  @State location: string = ''
  @State description: string = ''
  @State imageUrl: string = ''
  @State uploading: boolean = false
  @State submitting: boolean = false

  choosePhoto(): void {
    this.uploading = true;
    pickAndUpload().then((url: string) => {
      this.uploading = false;
      this.imageUrl = url;
    }).catch((err: Error) => {
      this.uploading = false;
      promptAction.showToast({ message: '未选择图片或上传失败' });
    });
  }

  submit(): void {
    if (this.location === '') {
      promptAction.showToast({ message: '请填写发现位置' });
      return;
    }
    this.submitting = true;
    httpPost('/api/report', {
      species: this.species,
      location: this.location,
      description: this.description,
      image: this.imageUrl
    } as ReqReportBody).then((res) => {
      this.submitting = false;
      if (res.code === 200) {
        promptAction.showToast({ message: '上报成功，等待志愿者接单' });
        this.location = '';
        this.description = '';
        this.imageUrl = '';
      } else {
        promptAction.showToast({ message: res.msg });
      }
    }).catch((err: Error) => {
      this.submitting = false;
      promptAction.showToast({ message: '网络错误' });
    });
  }

  build() {
    Column() {
      Row() {
        Text('流浪动物上报').fontSize(18).fontWeight(FontWeight.Bold)
        Blank()
        Text('我的上报记录 >').fontSize(13).fontColor('#5a7bd6')
          .onClick(() => { router.pushUrl({ url: 'pages/ReportListPage' }); })
      }.width('100%').padding(16)

      Scroll() {
        Column({ space: 12 }) {
          Text('发现流浪/受伤的猫狗？请填写以下信息，志愿者会尽快接单救助。')
            .fontSize(13).fontColor('#8a8a8a').width('92%')

          // 种类选择
          Row({ space: 16 }) {
            ForEach(['猫', '狗'], (s: string) => {
              Text(s)
                .fontSize(15)
                .fontColor(this.species === s ? '#ffffff' : '#444')
                .padding({ left: 20, right: 20, top: 8, bottom: 8 })
                .backgroundColor(this.species === s ? '#5a7bd6' : '#eee')
                .borderRadius(18)
                .onClick(() => { this.species = s; })
            })
          }.width('92%').justifyContent(FlexAlign.Start)

          TextInput({ placeholder: '发现位置（如：图书馆东侧花坛）' })
            .width('92%').height(44)
            .onChange((v: string) => { this.location = v; })

          TextArea({ placeholder: '描述情况（受伤情况、是否亲人等）' })
            .width('92%').height(90)

          // 图片
          Column({ space: 8 }) {
            if (this.imageUrl !== '') {
              Image(fullUrl(this.imageUrl)).width(140).height(110).borderRadius(8).objectFit(ImageFit.Cover)
            }
            Button(this.imageUrl !== '' ? '重新选择照片' : '上传现场照片')
              .fontSize(14)
              .enabled(!this.uploading)
              .onClick(() => { this.choosePhoto(); })
          }.width('92%').alignItems(HorizontalAlign.Start)

          Button('提交上报')
            .width('92%').height(46).fontSize(17)
            .enabled(!this.submitting)
            .backgroundColor('#e67e22')
            .onClick(() => { this.submit(); })
        }
        .width('100%').padding({ bottom: 20 })
      }
      .width('100%').scrollBar(BarState.Off)
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}