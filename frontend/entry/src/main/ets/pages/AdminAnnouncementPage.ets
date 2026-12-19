// 管理员：公告管理（新增 / 编辑 / 删除）
import { promptAction } from '@kit.ArkUI';
import { httpGet, httpPost, httpPut, httpDelete } from '../common/HttpUtil';
import { Announcement, ReqAnnouncement } from '../common/Models';

@Entry
@Component
struct AdminAnnouncementPage {
  @State list: Announcement[] = []
  @State showForm: boolean = false
  @State editingId: number = 0
  @State title: string = ''
  @State content: string = ''
  @State type: string = '领养须知'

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
      } else {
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

  build() {
    Column() {
      Row() {
        Text('公告管理').fontSize(18).fontWeight(FontWeight.Bold)
        Blank()
        Button(this.showForm ? '收起' : '新增公告').fontSize(13).height(34)
          .onClick(() => {
            if (!this.showForm) { this.resetForm(); }
            this.showForm = !this.showForm;
          })
      }.width('100%').padding(12)

      if (this.showForm) {
        Column({ space: 10 }) {
          Row({ space: 10 }) {
            ForEach(['领养须知', '救助通知'], (t: string) => {
              Text(t).fontSize(13).fontColor(this.type === t ? '#fff' : '#444')
                .padding({ left: 12, right: 12, top: 5, bottom: 5 })
                .backgroundColor(this.type === t ? '#5a7bd6' : '#eee').borderRadius(12)
                .onClick(() => { this.type = t; })
            })
          }.width('92%').justifyContent(FlexAlign.Start)
          TextInput({ placeholder: '标题', text: this.title }).width('92%').height(40)
            .onChange((v: string) => { this.title = v; })
          TextArea({ placeholder: '内容', text: this.content }).width('92%').height(70)
            .onChange((v: string) => { this.content = v; })
          Button('保存公告').width('92%').height(40).onClick(() => { this.save(); })
        }.width('100%').alignItems(HorizontalAlign.Center).margin({ bottom: 10 })
      }

      List() {
        ForEach(this.list, (item: Announcement) => {
          ListItem() {
            Column({ space: 5 }) {
              Row() {
                Text(item.title).fontSize(15).fontWeight(FontWeight.Bold)
                Text(item.type).fontSize(11).fontColor('#5a7bd6')
                Blank()
                Text('编辑').fontSize(13).fontColor('#5a7bd6')
                  .onClick(() => { this.edit(item); })
                Text('删除').fontSize(13).fontColor('#e74c3c').margin({ left: 12 })
                  .onClick(() => { this.remove(item.id); })
              }.width('100%')
              Text(item.content).fontSize(13).fontColor('#666').maxLines(2)
                .textOverflow({ overflow: TextOverflow.Ellipsis })
            }
            .width('100%').padding(12).backgroundColor(Color.White).borderRadius(10)
            .margin({ left: 12, right: 12, bottom: 10 })
          }
        }, (item: Announcement) => item.id.toString())
      }.width('100%').scrollBar(BarState.Off)
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}