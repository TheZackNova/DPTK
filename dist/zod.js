// DPTK zod.js 1.0.0
import { registerMvuSchema } from "https://testingcf.jsdelivr.net/gh/StageDog/tavern_resource/dist/util/mvu_zod.js";

// 斗破苍穹变量结构 v2.2。宿主提供 Zod 4 的全局 z；本文件不包含任何剧情数据库。
export function buildSchema(z) {
  const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  const S = (value = '') => z.string().default(value);
  const SN = () => z.string().nullable().default(null);
  const N = (value, lo, hi, integer = false) => z.number().finite()
    .transform(v => Math.min(hi, Math.max(lo, integer ? Math.round(v) : v))).default(value);
  const __ZH_ENUM = {'1':"1",'\u672a\u547d\u540d':"chưa đặt tên",'\u5f85\u6838\u5b9e':"chờ xác minh",'v1':"v1",'\u672a\u5165\u95e8':"chưa nhập môn",'\u5165\u95e8':"nhập môn",'\u719f\u7ec3':"thuần thục",'\u5c0f\u6210':"tiểu thành",'\u5927\u6210':"đại thành",'\u5706\u6ee1':"viên mãn",'\u5b9e\u9645\u5386\u53f2':"lịch sử thực",'\u5c0f\u4e16\u754c':"tiểu thế giới",'\u5e7b\u5883':"ảo cảnh",'\u8bc6\u6d77':"thức hải",'\u6597\u7834\u82cd\u7a79':"Đấu Phá Thương Khung",'\u65e0':"không",'\u5f53\u524d\u5e55':"màn hiện tại",'\u524d\u53f2\u7bc7':"Thiên Tiền sử",'\u5e55\u95f4':"giữa các màn",'\u672a\u53d1\u751f':"chưa xảy ra",'\u5df2\u53d1\u751f':"đã xảy ra",'\u5df2\u6539\u5199':"đã cải biến",'\u65e0\u6cd5\u53d1\u751f':"không thể xảy ra",'\u6269\u6563\u4e2d':"đang lan rộng",'\u6536\u675f\u4e2d':"đang thu hẹp",'\u672c\u7bc7':"thiên này",'\u672c\u90e8':"bộ này",'\u8de8\u90e8':"xuyên bộ",'\u662f':"có",'\u5426':"không phải",'\u672a\u77e5':"không rõ",'\u672a\u786e\u8ba4':"chưa xác nhận",'\u5728\u573a':"có mặt",'\u4e0d\u5728\u573a':"vắng mặt",'\u5f85\u6838':"chờ xét",'\u5df2\u5efa\u6863':"đã lập hồ sơ",'\u6682\u65e0\u5b9e\u636e':"chưa có bằng chứng",'\u65e0\u6b64\u80fd\u529b':"không có năng lực này",'\u672a\u7ed3\u7b97':"chưa kết toán",'\u6210\u529f':"thành công",'\u5931\u8d25':"thất bại",'\u5f85\u627f\u63a5':"chờ nối tiếp",'\u5df2\u627f\u63a5':"đã nối tiếp",'\u672a\u521d\u59cb\u5316':"chưa khởi tạo",'\u975e\u70bc\u836f\u5e08':"không phải luyện dược sư",'\u5b66\u5f92':"học đồ",'\u4e00\u54c1':"Nhất phẩm",'\u4e8c\u54c1':"Nhị phẩm",'\u4e09\u54c1':"Tam phẩm",'\u56db\u54c1':"Tứ phẩm",'\u4e94\u54c1':"Ngũ phẩm",'\u516d\u54c1':"Lục phẩm",'\u4e03\u54c1':"Thất phẩm",'\u516b\u54c1':"Bát phẩm",'\u4e5d\u54c1\u5b9d\u4e39\u5b97\u5e08':"Cửu phẩm Bảo Đan Tông Sư",'\u4e5d\u54c1\u7384\u4e39\u5b97\u5e08':"Cửu phẩm Huyền Đan Tông Sư",'\u4e5d\u54c1\u91d1\u4e39\u5b97\u5e08':"Cửu phẩm Kim Đan Tông Sư",'\u5e1d\u54c1':"Đế phẩm",'\u51e1\u5883':"Phàm cảnh",'\u7075\u5883':"Linh cảnh",'\u5929\u5883':"Thiên cảnh",'\u5e1d\u5883':"Đế cảnh",'\u672a\u5b9a':"chưa định",'\u521d\u671f':"sơ kỳ",'\u4e2d\u671f':"trung kỳ",'\u540e\u671f':"hậu kỳ",'\u5927\u5706\u6ee1':"đại viên mãn",'AI\u62df\u65b9':"AI soạn phương"};
  const __fold = s => String(s).normalize('NFC').toLowerCase().replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  const E = (values, value) => z.preprocess(v => {
    if (typeof v !== 'string' || values.includes(v)) return v;
    const t = __ZH_ENUM[v.trim()] ?? v.trim();
    if (values.includes(t)) return t;
    const f = __fold(t);
    return values.find(x => __fold(x) === f) ?? v;
  }, z.enum(values)).default(value);
  const O = shape => z.preprocess(v => v == null ? {} : v, z.object(shape));
  const R = (item, key = z.string()) => z.preprocess(v => v == null ? {} : v, z.record(key, item));
  const SA = () => z.preprocess(v => typeof v === 'string' ? v.split(/[、，,]/u).map(s=>s.trim()).filter(Boolean) : v,
    z.array(z.string()).default([]));
  const q = z.number().finite().nonnegative().nullable().default(null);
  const age = z.number().int().nonnegative().nullable().default(null);
  const pct = value => N(value, 0, 100);
  const date = S().refine(v => v === '' || (/^Viêm lịch (?:trước )?năm (?:0|[1-9]\d*), tháng (?:0?[1-9]|1[0-2]), ngày (?:0?[1-9]|[12]\d|3[01])$/u.test(v) || /^\u708e\u5386(?:0|\u524d?[1-9]\d*)\u5e74(?:0?[1-9]|1[0-2])\u6708(?:0?[1-9]|[12]\d|3[01])\u65e5$/u.test(v)), 'Ngày_thế_giới phải để trống hoặc theo dạng Viêm lịch năm N, tháng MM, ngày DD');
  const grades = ['chưa khởi tạo','không phải luyện dược sư','học đồ','Nhất phẩm','Nhị phẩm','Tam phẩm','Tứ phẩm','Ngũ phẩm','Lục phẩm','Thất phẩm','Bát phẩm','Cửu phẩm Bảo Đan Tông Sư','Cửu phẩm Huyền Đan Tông Sư','Cửu phẩm Kim Đan Tông Sư','Đế phẩm'];
  const digits = ['Nhất','Nhị','Tam','Tứ','Ngũ','Lục','Thất','Bát','Cửu'];
  const realms = ['chưa khởi tạo', ...digits.map(n=>`Đấu Chi Lực·${n} đoạn`),
    ...['Đấu Giả','Đấu Sư','Đại Đấu Sư','Đấu Linh','Đấu Vương','Đấu Hoàng','Đấu Tông','Đấu Tôn','Đấu Thánh'].flatMap(r=>digits.map(n=>`${r}·${n} tinh`)),
    'Đấu Tôn đỉnh phong', ...digits.map(n=>`Đấu Tôn đỉnh phong·${n} chuyển`), 'Bán Thánh','Bán Thánh·sơ cấp','Bán Thánh·trung cấp','Bán Thánh·cao cấp','Đấu Đế'];
  // Chinese realm names (older text, or the model slipping back) -> Vietnamese enum value
  const __zhRealm = v => { if (typeof v !== 'string') return v; const R = {'\u6597\u4e4b\u529b':'Đấu Chi Lực','\u6597\u4e4b\u6c14':'Đấu Chi Khí','\u6597\u8005':'Đấu Giả','\u6597\u5e08':'Đấu Sư','\u5927\u6597\u5e08':'Đại Đấu Sư','\u6597\u7075':'Đấu Linh','\u6597\u738b':'Đấu Vương','\u6597\u7687':'Đấu Hoàng','\u6597\u5b97':'Đấu Tông','\u6597\u5c0a':'Đấu Tôn','\u6597\u5723':'Đấu Thánh','\u6597\u5c0a\u5dc5\u5cf0':'Đấu Tôn đỉnh phong','\u534a\u5723':'Bán Thánh','\u6597\u5e1d':'Đấu Đế','\u672a\u521d\u59cb\u5316':'chưa khởi tạo'}; const N = '\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d', U = {'\u6bb5':'đoạn','\u661f':'tinh','\u8f6c':'chuyển'}, L = {'\u521d\u7ea7':'sơ cấp','\u4e2d\u7ea7':'trung cấp','\u9ad8\u7ea7':'cao cấp'}; const [a, b] = v.split('\u00b7'); if (!(a in R)) return v; if (b == null) return R[a]; if (b in L) return R[a] + '\u00b7' + L[b]; const i = N.indexOf(b[0]); return i >= 0 && U[b[1]] ? R[a] + '\u00b7' + digits[i] + ' ' + U[b[1]] : v; };
  const realmName = z.preprocess(v=>typeof v==='string'?__zhRealm(v).replace(/^Đấu Chi Khí(?=·)/u,'Đấu Chi Lực'):v,E(realms,'chưa khởi tạo'));
  const Realm = O({Cảnh_giới:realmName, Tiến_độ_cảnh_giới:pct(0), Thuộc_tính_đấu_khí:S('không')})
    .transform(v=>{ if(v.Cảnh_giới.startsWith('Đấu Chi Lực'))v.Thuộc_tính_đấu_khí='không'; return v; });
  const Soul = O({Cảnh_giới:E(['chưa khởi tạo','Phàm cảnh','Linh cảnh','Thiên cảnh','Đế cảnh'],'chưa khởi tạo'), Giai_đoạn:E(['chưa định','sơ kỳ','trung kỳ','hậu kỳ','đại viên mãn'],'chưa định')});
  const stage = n => n===100?'viên mãn':n>=75?'đại thành':n>=50?'tiểu thành':n>=25?'thuần thục':n>=1?'nhập môn':'chưa nhập môn';
  const skill = (field) => O({Đẳng_giai:S('chưa định'), Cảnh_giới:S('chưa nhập môn'), Thuộc_tính:S('không'), [field]:pct(0), Hiệu_quả:S('chờ xác minh')})
    .transform(v=>({...v,Cảnh_giới:stage(v[field])}));
  const checked=()=>z.preprocess(v=>{
    if(typeof v!=='string')return v;
    const text=v.trim();
    const combined=/^đã lập hồ sơ\s*(?:（\s*(chưa có bằng chứng|không có năng lực này)\s*）|\(\s*(chưa có bằng chứng|không có năng lực này)\s*\))$/iu.exec(text);
    return combined?(combined[1]||combined[2]):text;
  },E(['chờ xét','đã lập hồ sơ','chưa có bằng chứng','không có năng lực này'],'chờ xét'));
  const audit=O({Công_pháp:checked(),Đấu_kỹ:checked()});
  const Cultivation = {Cảnh_giới:Realm, Công_pháp:R(skill('Tiến_độ')), Đấu_kỹ:R(skill('Độ_thuần_thục')), Phẩm_cấp_luyện_dược_sư:E(grades,'chưa khởi tạo'), Cảnh_giới_linh_hồn:Soul};
  const Person = {Hồ_sơ_năng_lực:audit,
    Giới_tính:S('không rõ'), Tuổi:age, Vị_trí:S(), Trạng_thái_có_mặt:E(['chưa xác nhận','có mặt','vắng mặt'],'chưa xác nhận'),
    Quan_hệ:S(), Tổ_chức:S('không'), Ngoại_hình:S(), Trang_phục:S(), Tình_trạng_hiện_tại:S(), Tiếng_lòng:S(), Độ_hảo_cảm:pct(0), ...Cultivation
  };
  const Partner = {...Person, Dữ_liệu_NSFW:O({Môi_anh_đào:S(),Ngực:S(),Tiểu_huyệt:S(),Mông:S(),Hậu_đình:S(),Bàn_chân_ngọc:S()})};
  const Item = O({Phân_loại:S(), Đẳng_giai:S('chưa định'), Nguồn:S(), Giới_thiệu:S(), Số_lượng:q, Đơn_vị:S()});
  const Material = O({Tên_vật_phẩm:S(), Số_lượng:q, Đơn_vị:S()});
  const Record = O({
    ID_đan_phương:S(), Phiên_bản_đan_phương:S(), Người_luyện:S(), Kết_quả:E(['chưa kết toán','thành công','thất bại'],'chưa kết toán'),
    Tiêu_hao:z.array(Material).default([]), Sản_phẩm:z.array(Material).default([]),
    Tỉ_lệ_thành_công:z.number().finite().min(0).max(100).nullable().default(null),
    Giá_trị_ngẫu_nhiên:z.number().finite().min(0).max(100).nullable().default(null), Phiên_bản_công_thức:S('v1'),
    Định_danh_ngữ_cảnh:S(), Thời_điểm_kết_toán:S(), Đã_kết_toán:z.boolean().default(false),
    Trạng_thái_nối_chính_văn:E(['chờ nối tiếp','đã nối tiếp'],'đã nối tiếp'), Tóm_tắt_nối_chính_văn:S(),
    ID_tin_nối_chính_văn:SN(), Trang_tin_nối_chính_văn:z.number().int().nonnegative().nullable().default(null), Thời_điểm_nối_chính_văn:SN()
  });
  const Story = {
    Thời_không:O({Ngày_thế_giới:date, Ngày_cảnh:SN(), Tầng_thời_không:E(['lịch sử thực','tiểu thế giới','ảo cảnh','thức hải'],'lịch sử thực'), Địa_điểm:S(),
      Bộ_hiện_tại:z.enum(['Đấu Phá Thương Khung']).nullable().default(null), Thiên_hiện_tại:SN(), Màn_hiện_tại:SN(), Màn_kế_tiếp:SN(), Tóm_tắt_nhảy_thời_gian:SN()}),
    Hướng_dẫn_nguyên_tác:O({Màn:SN(), Nguồn:E(['không','màn hiện tại','Thiên Tiền sử','giữa các màn'],'không'), Sự_kiện_hiện_tại:SN(),
      Sự_kiện:R(O({Ngày:S(), Tiêu_đề:S(), Trạng_thái:E(['chưa xảy ra','đã xảy ra','đã cải biến','không thể xảy ra'],'chưa xảy ra'), Nguyên_nhân:S(), Hiệu_ứng_cánh_bướm_liên_quan:SA()}))}),
    Hiệu_ứng_cánh_bướm:R(z.preprocess(v=>{
      if(typeof v!=='string'||!v.trim())return v;
      const when=v.trimStart().match(/^(Viêm lịch (?:trước )?năm (?:0|[1-9]\d*), tháng (?:0?[1-9]|1[0-2]), ngày (?:0?[1-9]|[12]\d|3[01]))/u);
      return {Hướng_thực_tế:v,Xảy_ra_tại:{Ngày:when?.[1]||''}};
    },O({Tên:S(),Hướng_nguyên_tác:S(),Hướng_thực_tế:S(),Xảy_ra_tại:O({Ngày:S(),Màn:S()}),Ảnh_hưởng_tới:SA(),Trạng_thái:E(['đang lan rộng','đang thu hẹp'],'đang lan rộng')})),z.string().regex(/^B[1-9]\d*$/u)),
    Cải_biến_vĩnh_viễn:R(z.preprocess(v=>typeof v==='string'?{Nội_dung:v}:v,
      O({Nội_dung:S(),Phạm_vi_ảnh_hưởng:E(['thiên này','bộ này','xuyên bộ'],'bộ này')})),z.string().regex(/^P[1-9]\d*$/u)),
    Lưu_trữ_nhân_vật:R(O({Kết_cục:S(),Quan_hệ:S()}))
  };
  const Root = O({...Story,
    Nhân_vật_chính:O({Họ_tên:S('chưa đặt tên'),Giới_tính:S('không rõ'),Tuổi:age,Vị_trí:S(),Thân_phận:S('chưa định'),Là_người_xuyên_không:E(['có','không phải'],'không phải'),Thuộc_tính_đấu_khí_tiên_thiên:S('không'),Tổ_chức:S('không'),Ngoại_hình:S(),Trang_phục:S(),Tình_trạng_hiện_tại:S(),Sinh_mệnh:pct(100),Đấu_khí:pct(100),...Cultivation}),
    Trang_bị:R(O({Phân_loại:S(),Nguồn:S(),Năng_lực:S(),Giới_thiệu:S()})), Không_gian_trữ_vật:R(Item), Nhân_vật:R(O(Person)), Bạn_lữ:R(O(Partner)),
    Thú_sủng:R(O({Giới_tính:S('không rõ'),Vị_trí:S(),Cấp:S('chưa định'),Huyết_mạch:S('chưa định'),Ngoại_hình:S(),Tiềm_lực:S('chưa định'),Tiếng_lòng:S(),Cảnh_giới:Realm,Hồ_sơ_năng_lực:audit,Công_pháp:R(skill('Tiến_độ')),Đấu_kỹ:R(skill('Độ_thuần_thục'))})),
    Luyện_đan:O({Đan_phương_đã_nắm:R(O({Phiên_bản:S('1'),Nguồn:S(),Thời_gian:S()})),
      Đan_phương_tự_soạn:R(O({Phiên_bản:S('1'),Tên:S(),Tính_chất_nguồn:z.literal('AI soạn phương').default('AI soạn phương'),
        Đan_phương_thực_thi_đầy_đủ:R(z.unknown()),Thời_điểm_xác_nhận:S()})), Ghi_chép_luyện_chế:R(Record)})
  });
  return z.preprocess(v=>{
    if(!isObj(v))return v;
    // 迁移旧版所在地与内心话；显式提供的新字段优先，不按日期创建剧情或人物。
    const data={...v};
    if(data.Thời_không==null)data.Thời_không={Địa_điểm: isObj(data.Nhân_vật_chính)?data.Nhân_vật_chính.Vị_trí||'':''};
    for(const group of ['Nhân_vật','Bạn_lữ','Thú_sủng']) {
      if(!isObj(data[group]))continue;
      data[group]=Object.fromEntries(Object.entries(data[group]).map(([name,p])=>{
        if(!isObj(p))return [name,p];
        const person={...p};
        if(person.Tiếng_lòng===undefined && typeof person.Lời_trong_lòng==='string')person.Tiếng_lòng=person.Lời_trong_lòng;
        delete person.Lời_trong_lòng;
        return [name,person];
      }));
    }
    return data;
  },Root).superRefine((d,ctx)=>{
    for(const name of Object.keys(d.Nhân_vật))if(Object.hasOwn(d.Bạn_lữ,name))
      ctx.addIssue({code:'custom',path:['Bạn_lữ',name],message:'Một người không được nằm đồng thời trong Nhân_vật và Bạn_lữ'});
    for(const [id,e] of Object.entries(d.Hướng_dẫn_nguyên_tác.Sự_kiện))if(['đã cải biến','không thể xảy ra'].includes(e.Trạng_thái)&&!e.Nguyên_nhân.trim())
      ctx.addIssue({code:'custom',path:['Hướng_dẫn_nguyên_tác','Sự_kiện',id,'Nguyên_nhân'],message:'Đã cải biến hoặc không thể xảy ra thì phải ghi nguyên nhân thực tế'});
  }).transform(d=>{
    for(const group of [d.Nhân_vật,d.Bạn_lữ,d.Thú_sủng])for(const p of Object.values(group))for(const k of ['Công_pháp','Đấu_kỹ']){
      if(Object.keys(p[k]).length)p.Hồ_sơ_năng_lực[k]='đã lập hồ sơ';
      else if(p.Hồ_sơ_năng_lực[k]==='đã lập hồ sơ')p.Hồ_sơ_năng_lực[k]='chờ xét';
    }
    d.Nhân_vật_chính.Vị_trí=d.Thời_không.Địa_điểm;
    const known=s=>!!s&& !['không rõ','chưa xác nhận'].includes(s);
    for(const people of [d.Nhân_vật,d.Bạn_lữ])for(const p of Object.values(people))
      p.Trạng_thái_có_mặt=known(p.Vị_trí)&&known(d.Thời_không.Địa_điểm)?(p.Vị_trí===d.Thời_không.Địa_điểm?'có mặt':'vắng mặt'):'chưa xác nhận';
    const events=d.Hướng_dẫn_nguyên_tác.Sự_kiện;
    if(!d.Hướng_dẫn_nguyên_tác.Sự_kiện_hiện_tại||events[d.Hướng_dẫn_nguyên_tác.Sự_kiện_hiện_tại]?.Trạng_thái!=='chưa xảy ra')
      d.Hướng_dẫn_nguyên_tác.Sự_kiện_hiện_tại=Object.keys(events).find(id=>events[id].Trạng_thái==='chưa xảy ra')??null;
    return d;
  });
}

export const Schema = buildSchema(z);
$(() => registerMvuSchema(Schema));

// DPTK het file
