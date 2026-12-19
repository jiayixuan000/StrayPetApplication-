// 志愿者：领养申请审核 + 回访记录
import { promptAction } from '@kit.ArkUI';
import { httpGet, httpPut, httpPost } from '../common/HttpUtil';
import { Adoption, ReqAudit, ReqFollowUp } from '../common/Models';

@Entry
@Component
struct VolunteerAdoptionPage {
  @State list: Adoption[] = []
  @State filter: string = '待审核'

  aboutToAppear(): void {
    this.load();
  }

  load(): void {
    httpGet('/api/adoption').then((res) => {
      if (res.code === 200) {
        this.list = res.data as Adoption[];
      }
    });
  }

  pass(id: number): void {
    httpPut('/api/adoption/' + id + '/audit', { audit: '通过' } as ReqAudit).then((res) => {
      promptAction.showToast({ message: res.code === 200 ? '已通过' : res.msg });
      this.load();
    });
  }

reject(id: number): void {
    // 简化实现：以默认理由驳回（如需自定义理由可在后端扩展）
    httpPut('/api/adoption/' + id + '/audit', { audit: '驳回', rejectReason: '居住条件或养宠经验不符合要求，请完善后重新申请。' } as ReqAudit)
      .then((res) => {
        promptAction.showToast({ message: '已驳回' });
        this.load();
      });
  }

  addFollowUp(id: number): void {
    this.showFollowDialog(id);
  }

  showFollowDialog(id: number): void {
    AlertDialog.show({
      title: '添加回访记录',
      message: '选择回访周期并填写内容（一周/一个月/三个月）',
      primaryButton: { value: '一周', action: () => { this.postFollow(id, 1); } },
      secondaryButton: { value: '一个月', action: () => { this.postFollow(id, 2); } }
    });
  }

  postFollow(id: number, round: number): void {
    const content: string = round + ' 周期回访打卡：动物状态良好，由领养人照顾。';
    httpPost('/api/adoption/' + id + '/followUp', { round: round, content: content, image: '' } as ReqFollowUp)
      .then((res) => {
        promptAction.showToast({ message: res.code === 200 ? '回访已记录' : res.msg });
      });
  }

  statusColor(s: string): string {
    if (s === '通过') return '#2ea44f';
    if (s === '驳回') return '#e74c3c';
    return '#e67e22';
  }

  build() {
    Column() {
      Row() {
        Text('领养申请审核').fontSize(18).fontWeight(FontWeight.Bold)
        Blank()
        Row({ space: 6 }) {
          ForEach(['待审核', '通过', '驳回', '全部'], (f: string) => {
            Text(f).fontSize(12)
              .fontColor(this.filter === f ? '#ffffff' : '#666')
              .padding({ left: 8, right: 8, top: 4, bottom: 4 })
              .backgroundColor(this.filter === f ? '#5a7bd6' : '#eee')
              .borderRadius(10)
              .onClick(() => { this.filter = f; })
          })
        }
      }.width('100%').padding(12)

      List() {
        ForEach(this.list, (item: Adoption) => {
          if (this.filter === '全部' || item.status === this.filter) {
            ListItem() {
              Column({ space: 6 }) {
                Row() {
                  Text('动物ID：' + item.animalId).fontSize(15).fontWeight(FontWeight.Bold)
                  Blank()
                  Text(item.status).fontSize(12).fontColor(this.statusColor(item.status))
                }.width('100%')
                Text('居住：' + item.dormitory).fontSize(13).fontColor('#555')
                Text('经验：' + item.experience).fontSize(13).fontColor('#555').maxLines(1)
                if (item.status === '待审核') {
                  Row({ space: 10 }) {
                    Button('通过').fontSize(13).height(32).backgroundColor('#2ea44f')
                      .onClick(() => { this.pass(item.id); })
                    Button('驳回').fontSize(13).height(32).backgroundColor('#e74c3c')
                      .onClick(() => { this.reject(item.id); })
                  }.width('100%').justifyContent(FlexAlign.End)
                }
if (item.status === '通过') {
                  Row() {
                    Blank()
                    Button('添加回访').fontSize(13).height(32).backgroundColor('#5a7bd6')
                      .onClick(() => { this.addFollowUp(item.id); })
                  }.width('100%')
                }
              }
              .width('100%').padding(12).backgroundColor(Color.White).borderRadius(10)
              .margin({ left: 12, right: 12, bottom: 10 })
            }
          }
        }, (item: Adoption) => item.id.toString())
      }.width('100%').scrollBar(BarState.Off)
    }
    .width('100%').height('100%')
    .backgroundColor('#f5f7fb')
  }
}