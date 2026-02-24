import HeroSection from "@/components/HeroSection";
import TableOfContents from "@/components/TableOfContents";
import ChapterHeading from "@/components/ChapterHeading";
import ChapterDivider from "@/components/ChapterDivider";
import BlockQuote from "@/components/BlockQuote";
import DataTable from "@/components/DataTable";
import References from "@/components/References";
import {
  references,
  tableChapter5Headers,
  tableChapter5Rows,
  tableChapter7Headers,
  tableChapter7Rows,
} from "@/lib/content";

function P({ children, dropCap }: { children: React.ReactNode; dropCap?: boolean }) {
  return (
    <p className={`text-[1.1rem] leading-loose text-navy/90 mb-6 text-justify ${dropCap ? "drop-cap" : ""}`}>
      {children}
    </p>
  );
}

function Sup({ n }: { n: number }) {
  return (
    <sup className="ml-0.5">
      <a href={`#ref-${n}`} title={`Xem nguồn [${n}]`} className="hover:text-gold transition-colors">
        {n}
      </a>
    </sup>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />

      <div className="flex max-w-7xl mx-auto px-4 md:px-8 py-8 gap-8">
        <TableOfContents />

        <article className="flex-1 max-w-4xl">
          {/* ===== DẪN NHẬP ===== */}
          <section id="dan-nhap" className="mb-12">
            <ChapterHeading id="dan-nhap-heading" title="Dẫn Nhập: Trái Tim Sinh Động Của Một Sứ Mạng Toàn Cầu" />
            <P dropCap>
              Trong lịch sử tư tưởng và thực hành tâm linh của Giáo hội Công giáo, hiếm có một hình thức đạo đức nào lại trải qua một quá trình tiến hóa sâu sắc và mang tính cấu trúc hình thành căn tính của một hội dòng vĩ đại như Lòng sùng kính Thánh Tâm Chúa Giêsu đối với Dòng Tên (Societas Iesu - SJ). Vượt xa khỏi những biểu hiện sùng kính ủy mị hay những nghi thức ngoại tại đơn thuần, Lòng sùng kính Thánh Tâm trong lăng kính của Dòng Tên được định vị như một cốt lõi thần học, một phương pháp luận linh đạo và một xung lực truyền giáo không thể tách rời khỏi đặc sủng của Dòng.<Sup n={1} /> Sự đan xen mang tính hữu cơ này không phải là một sự lắp ghép khiên cưỡng của lịch sử, mà là kết quả của một quá trình dung hợp thần học kéo dài hơn năm thế kỷ, bắt nguồn từ những trải nghiệm thiêng liêng nguyên thủy của Thánh Inhã Loyola (Ignatius of Loyola), được bồi đắp qua những mặc khải thần bí tại Paray-le-Monial trong thế kỷ mười bảy, và được thể chế hóa qua các văn kiện tối cao của các Tổng Tu Nghị.<Sup n={2} />
            </P>
            <P>
              Báo cáo nghiên cứu chuyên sâu này trình bày một phân tích toàn diện, hệ thống và đa chiều về tiến trình phát triển của Lòng sùng kính Thánh Tâm trong truyền thống Dòng Tên. Thông qua việc khảo sát nghiêm ngặt các văn bản cội nguồn Giáo phụ, cấu trúc nội tại của sách Linh Thao (Spiritual Exercises), các sự kiện lịch sử mang tính bước ngoặt, cũng như các sắc lệnh từ các Tổng Tu Nghị, báo cáo làm sáng tỏ cách thức Dòng Tên đã tiếp nhận và bảo vệ một linh đạo lấy &quot;trái tim&quot; làm trung tâm vũ trụ luận. Bên cạnh đó, phân tích này cũng đi sâu vào tiến trình chuyển đổi mang tính cơ cấu của Tông Đồ Cầu Nguyện (Apostleship of Prayer) thành Mạng lưới Cầu nguyện Toàn cầu của Đức Giáo Hoàng (Pope&apos;s Worldwide Prayer Network), đồng thời đặt Lòng sùng kính này vào bối cảnh huấn quyền hiện đại qua các thông điệp của Đức Thánh Cha Phanxicô, đặc biệt là thông điệp Dilexit Nos (2024).<Sup n={5} />
            </P>
          </section>

          <ChapterDivider />

          {/* ===== CHƯƠNG I ===== */}
          <section id="chuong-1" className="mb-12">
            <ChapterHeading id="chuong-1-heading" title="Chương I: Nền Tảng Cội Nguồn - Kinh Thánh, Giáo Phụ Và Chiều Kích Thần Bí Đầu Tiên" />
            <P dropCap>
              Để hiểu thấu đáo cách thức Dòng Tên tiếp nhận Thánh Tâm, bước đầu tiên cần phải giải cấu trúc nền tảng Kinh Thánh và Giáo phụ mà trên đó Giáo hội đã xây dựng Lòng sùng kính này. Các nhà thần học nhận thức rõ ràng rằng một hình thức sùng kính của Giáo hội phổ quát không bao giờ được phép đặt nền tảng duy nhất trên một mặc khải tư (private revelation), dù mặc khải đó có vĩ đại đến đâu.<Sup n={9} /> Nền tảng đích thực phải luôn được neo chặt trong mặc khải Kitô giáo công khai do các Tông đồ truyền lại.<Sup n={9} />
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="dau-an-kinh-thanh" title="Dấu Ấn Kinh Thánh Và Kiến Trúc Thần Học Giáo Phụ" level={3} />
            </div>
            <P>
              Trong kho tàng Phúc Âm, đặc biệt là thần học của Thánh Gioan, hình ảnh cạnh sườn Chúa Giêsu bị đâm thâu trên thập giá (Ga 19,33-35) và hình ảnh dòng nước hằng sống tuôn trào từ lòng Người (Ga 7,37-39) tạo nên những nguyên mẫu biểu tượng (archetypal symbols) mạnh mẽ nhất về Thánh Tâm.<Sup n={9} /> Những hình ảnh Kinh Thánh này đã sớm thu hút sự chiêm niệm sâu sắc của các Giáo phụ. Linh mục Hugo Rahner, S.J., một học giả vĩ đại của Dòng Tên, đã dày công phân tích, thu thập và hệ thống hóa các bản văn Giáo phụ liên quan đến Thánh Tâm, qua đó phác thảo ra ba dòng chảy tư tưởng chủ đạo đã nuôi dưỡng truyền thống này.<Sup n={9} />
            </P>
            <P>
              Dòng chảy thứ nhất tập trung vào việc kiến giải đoạn Phúc Âm Ga 7,37-39 về dòng nước hằng sống. Phân tích của Hugo Rahner chỉ ra rằng cách hiểu này bắt nguồn từ thần học của Origen và được tiếp nối, phát triển bởi các Giáo phụ vĩ đại của cả phương Đông và phương Tây, đặc biệt là Thánh Ambrose và Thánh Augustine.<Sup n={9} /> Dòng chảy thứ hai bắt nguồn từ hình ảnh Thánh Gioan Tông đồ tựa đầu vào ngực Chúa Giêsu trong Bữa Tiệc Ly, một biểu tượng của sự mật thiết nội tâm và việc đón nhận sự khôn ngoan thần linh trực tiếp từ nhịp đập của Trái Tim Ngôi Lời.<Sup n={9} /> Dòng chảy thứ ba mang ý nghĩa Giáo hội học sâu sắc: các Giáo phụ chiêm ngắm việc Giáo hội được tạo thành từ cạnh sườn bị đâm thâu của Chúa Giêsu trên thập giá, tương tự như việc Eva được sinh ra từ cạnh sườn của Adam trong giấc ngủ.<Sup n={2} />
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="druzbicki" title="Những Dấu Chân Hệ Thống Hóa Đầu Tiên Trong Dòng Tên: Kasper Drużbicki" level={3} />
            </div>
            <P>
              Vào thế kỷ mười bảy, trước cả khi những mặc khải nổi tiếng tại Paray-le-Monial diễn ra, các tu sĩ Dòng Tên đã bắt đầu thiết lập các nền tảng trí thức và thần học cho việc sùng kính Thánh Tâm. Nhân vật tiên phong trong tiến trình này là linh mục người Ba Lan Kasper Drużbicki, S.J. (1590-1662).
            </P>
            <P>
              Trong kiệt tác thần học của mình mang tựa đề <em>Meta cordium – Cor Jesu</em> (Đích điểm của những trái tim - Trái tim Chúa Giêsu) xuất bản vào những năm 1640, Drużbicki đã trở thành người đầu tiên thiết lập một cơ sở lý luận thần học hoàn chỉnh cho Lòng sùng kính Thánh Tâm. Tác phẩm của ngài chứng minh rằng việc tôn kính Trái Tim Chúa Giêsu không phải là sự tôn thờ một cơ quan nội tạng sinh học bị cô lập, mà là sự tôn thờ chính Ngôi Lời Nhập Thể thông qua biểu tượng sống động nhất của tình yêu thần linh vô biên.
            </P>
            <P>
              Song song với những nỗ lực thần học của Drużbicki, nền văn chương biểu tượng (emblematic literature) do Dòng Tên khởi xướng tại vùng Flemish (Bỉ và Hà Lan ngày nay) cũng đóng vai trò vô cùng quan trọng trong việc mã hóa Lòng sùng kính Thánh Tâm thành các hình thức cầu nguyện thị giác. Họ tiếp cận quá trình đồng hình đồng dạng thiêng liêng này như một quá trình hội họa nội tâm, trong đó thao viên đóng vai trò là những nghệ nhân điêu luyện, sử dụng các vật liệu thiêng liêng để khắc họa và bảo tồn chân dung của Chúa vào sâu thẳm trái tim mình.
            </P>
          </section>

          <ChapterDivider />

          {/* ===== CHƯƠNG II ===== */}
          <section id="chuong-2" className="mb-12">
            <ChapterHeading id="chuong-2-heading" title="Chương II: Dấu Ấn Linh Thao - Trái Tim Chúa Và Con Đường Phân Định Của Thánh Inhã" />
            <P dropCap>
              Dù Thánh Inhã Loyola (1491-1556) sống vào thời kỳ mà Lòng sùng kính Thánh Tâm chưa được định hình thành một cấu trúc công khai với các hình ảnh như chúng ta biết ngày nay, toàn bộ hệ thống linh đạo và kinh nghiệm thiêng liêng của ngài lại chứa đựng DNA cốt tủy của Lòng sùng kính này.<Sup n={1} />
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="la-storta" title="Thị Kiến Tại La Storta: Khuôn Mặt Của Đấng Bị Đóng Đinh" level={3} />
            </div>
            <P>
              Kinh nghiệm mang tính nền tảng định hình sứ mạng của Dòng Tên diễn ra tại nguyện đường La Storta ở ngoại ô Rome. Tại đây, Thánh Inhã đã nhận được một thị kiến quyết định: ngài không nhìn thấy một vị vua vinh hiển ngự trên ngai vàng quyền lực, mà là một Chúa Giêsu vác thập giá, một Thiên Chúa làm người mang đầy thương tích và được thúc đẩy bởi một tình yêu thần linh vô tận.
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="chieu-sau" title="Chiều Sâu Linh Thao Và Việc &quot;Hiểu Biết Nội Tâm&quot;" level={3} />
            </div>
            <P>
              Tác phẩm kinh điển Linh Thao (Spiritual Exercises) của Thánh Inhã không chỉ là một cuốn cẩm nang cầu nguyện mà là một phương pháp luận hệ thống nhằm thanh luyện tâm hồn và tìm kiếm thánh ý Thiên Chúa. Xuyên suốt tiến trình Linh Thao, đặc biệt là trong Tuần thứ hai, Thánh Inhã liên tục mời gọi thao viên nài xin một ân sủng cốt lõi:
            </P>
            <BlockQuote attribution="Linh Thao, số 104">
              Xin ơn hiểu biết nội tâm về Chúa, Đấng đã làm người vì tôi, để tôi có thể yêu mến và theo Người mật thiết hơn.
            </BlockQuote>
            <P>
              Sự &quot;hiểu biết nội tâm&quot; này hoàn toàn khác biệt với sự thu thập kiến thức triết học hay thần học tư biện. Nó là một sự thấu hiểu từ &quot;trái tim đến trái tim&quot; (heart to heart), một sự gặp gỡ cá vị giữa hai người bạn.<Sup n={1} />
            </P>
            <BlockQuote attribution="Linh Thao, số 2">
              Không phải sự hiểu biết nhiều làm thỏa mãn và thỏa mãn linh hồn, mà là sự cảm nếm và nếm hưởng chân lý từ bên trong.
            </BlockQuote>
            <P>
              Đỉnh cao của tiến trình Linh Thao nằm ở &quot;Bài Chiêm niệm để được Tình yêu&quot; (Contemplation to Attain Love), nơi Thánh Inhã xác định rằng tình yêu đích thực phải được thể hiện qua hành động hơn là lời nói.
            </P>
            <BlockQuote attribution="Kinh Suscipe – Linh Thao, số 234">
              Chúa đã ban chính bản thân Người cho con, và con xin dâng lại trọn vẹn trí nhớ, trí hiểu, ý chí và mọi sự con có cho Chúa.
            </BlockQuote>

            <div className="mt-8 mb-6">
              <ChapterHeading id="hoi-tam" title="Khảo Sát Phút Hồi Tâm Qua Lăng Kính Thánh Tâm" level={3} />
            </div>
            <P>
              Việc thực hành Phút Hồi Tâm (Ignatian Examen) hàng ngày, một di sản cốt lõi khác của Thánh Inhã, cũng được làm phong phú một cách đáng kinh ngạc qua lăng kính của Lòng sùng kính Thánh Tâm:<Sup n={1} />
            </P>
            <P>
              <strong className="text-burgundy">Trái Tim Rực Lửa (A Heart Set on Fire):</strong> Ngọn lửa trên Thánh Tâm phản ánh đam mê mãnh liệt của Chúa Giêsu đối với Nước Trời và Công lý. Trong Examen, thao viên được mời gọi tự vấn xem trái tim mình đang rực cháy vì tình yêu và niềm vui nào.
            </P>
            <P>
              <strong className="text-burgundy">Trái Tim Đội Mão Gai (A Heart Crowned with Thorns):</strong> Vòng gai bao quanh Thánh Tâm đại diện cho sự hy sinh và đau khổ vì người khác. Nó thách thức thao viên suy tư về những &quot;vết thương&quot; của chính mình và của những con người đang bị &quot;đóng đinh&quot; trong thế giới hiện đại.
            </P>
            <P>
              <strong className="text-burgundy">Trái Tim Bị Đâm Thâu và Mở Ra (A Heart Exposed and Vulnerable):</strong> Hình ảnh trái tim trần trụi nhấn mạnh đến bản chất Thánh Thể (Eucharistic Heart) - một trái tim được chúc tụng, bị bẻ ra và được chia sẻ.
            </P>
          </section>

          <ChapterDivider />

          {/* ===== CHƯƠNG III ===== */}
          <section id="chuong-3" className="mb-12">
            <ChapterHeading id="chuong-3-heading" title="Chương III: Cuộc Gặp Gỡ Lịch Sử Tại Paray-le-Monial Và Vai Trò Của Thánh Claude La Colombière" />
            <P dropCap>
              Bước ngoặt lịch sử định hình diện mạo toàn cầu của Lòng sùng kính Thánh Tâm diễn ra vào cuối thế kỷ mười bảy tại nước Pháp, thông qua sự tương tác mang tính ngôn sứ giữa một nữ tu khiêm nhường Dòng Thăm Viếng, Thánh Margaret Mary Alacoque, và một linh mục Dòng Tên uyên bác, Thánh Claude La Colombière.<Sup n={3} />
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="jansen" title="Bối Cảnh Thần Học U Ám Của Thuyết Jansen" level={3} />
            </div>
            <P>
              Để đánh giá đúng tầm vóc của những mặc khải tại Paray-le-Monial, cần phải đặt chúng vào bối cảnh thần học Pháp thế kỷ 17, vốn đang bị bao trùm bởi cái bóng đen tối của chủ nghĩa thuyết Jansen (Jansenism). Thuyết Jansen là một trào lưu thần học có khuynh hướng dị giáo, nhấn mạnh cực đoan vào sự bại hoại hoàn toàn của bản tính con người do nguyên tội. Bầu khí sợ hãi mà thuyết Jansen tạo ra đã làm tê liệt đời sống thiêng liêng của nhiều tín hữu.<Sup n={4} />
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="paray" title="Sự Kiện Paray-le-Monial (1673-1675)" level={3} />
            </div>
            <P>
              Từ ngày 27 tháng 12 năm 1673 (Lễ Thánh Gioan Thánh Sử) cho đến năm 1675, tại tu viện Dòng Thăm Viếng ở Paray-le-Monial, nữ tu Margaret Mary Alacoque đã trải qua một loạt các mặc khải thần bí phi thường. Trong những thị kiến này, Chúa Giêsu đã mời gọi bà tựa đầu vào ngực Người, tiết lộ cho bà tình yêu vô lượng mà Người dành cho nhân loại.<Sup n={4} />
            </P>
            <P>
              Tuy nhiên, Margaret Mary vấp phải sự kháng cự mãnh liệt. Những thị kiến của bà bị coi là ảo tưởng (delusion), bị chính cộng đoàn của mình và các vị linh hướng bác bỏ.<Sup n={3} /> Trong bóng tối của sự cô lập, Chúa Giêsu đã an ủi bà bằng một lời hứa: Người sẽ gửi đến cho bà &quot;người tôi tớ trung thành và người bạn hoàn hảo&quot; để giúp bà hoàn thành sứ mạng.
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="colombiere" title="Sự Xác Chuẩn Của Thánh Claude La Colombière" level={3} />
            </div>
            <P>
              Người tôi tớ được hứa hẹn đó chính là linh mục Dòng Tên Claude La Colombière (1641-1682). Vào tháng 2 năm 1675, ở tuổi 34, Cha La Colombière được phái đến Paray-le-Monial. Khi lắng nghe Margaret Mary, Cha La Colombière, với nền tảng thần học vững chắc và sự nhạy bén của nhãn quan phân định thần khí I-nhã, đã nhanh chóng xác chuẩn rằng những trải nghiệm của bà hoàn toàn chân thực.<Sup n={3} />
            </P>
            <P>
              Vào ngày 21 tháng 6 năm 1675, trong khi Cha Claude cử hành Thánh lễ, Margaret Mary đã nhìn thấy một thị kiến trong đó trái tim của bà và trái tim của Cha Claude được hợp nhất và đắm chìm vào Thánh Tâm rực lửa của Chúa Kitô.<Sup n={3} />
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="nuoc-anh" title="Sứ Mạng Tại Nước Anh Và Sự Cắt Cử Lịch Sử" level={3} />
            </div>
            <P>
              Năm 1676, ngài được phái đến London, Anh Quốc, để làm tuyên úy. Bất chấp nguy hiểm đến tính mạng, ngài đã can đảm rao giảng và quảng bá Lòng sùng kính Thánh Tâm. Năm 1678, Cha Claude bị cuốn vào một âm mưu chính trị giả mạo nhắm vào người Công giáo. Ngài qua đời vào ngày 15 tháng 2 năm 1682 khi mới 41 tuổi.<Sup n={3} />
            </P>
            <P>
              Sáu năm sau khi ngài qua đời (1688), Margaret Mary đã nghe Chúa Kitô chính thức ủy thác sứ mạng bảo vệ và lan tỏa Lòng sùng kính Thánh Tâm cho các nữ tu Dòng Thăm Viếng và các linh mục Dòng Tên. Thánh Claude La Colombière được Đức Thánh Cha Gioan Phaolô II phong thánh vào năm 1992.
            </P>
          </section>

          <ChapterDivider />

          {/* ===== CHƯƠNG IV ===== */}
          <section id="chuong-4" className="mb-12">
            <ChapterHeading id="chuong-4-heading" title="Chương IV: Thể Chế Hóa, Lan Tỏa Toàn Cầu Và Vượt Qua Thời Kỳ Giải Thể" />
            <P dropCap>
              Sau cái chết của hai vị thánh tiên khởi, trọng trách biến Lòng sùng kính Thánh Tâm từ một thực hành cục bộ tại Pháp thành một phong trào linh đạo toàn cầu đã được Dòng Tên gánh vác trọn vẹn thông qua năng lực học thuật, tổ chức và nhiệt huyết truyền giáo phi thường.
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="gallifet" title="Sứ Mạng Toàn Cầu Của Joseph de Gallifet" level={3} />
            </div>
            <P>
              Người kế tục vĩ đại nhất là Linh mục Joseph de Gallifet, S.J. (1663-1747). Đỉnh cao ảnh hưởng của ngài diễn ra từ năm 1723 đến 1730, khi ngài thiết lập hơn 700 Liên Minh Thánh Tâm trải dài khắp châu Âu và lan rộng tới Ấn Độ, Nam Mỹ, Canada, Mexico và Trung Hoa. Về mặt học thuật, Gallifet đã xuất bản tác phẩm thần học vĩ đại <em>De Cultu Sacrosancti Cordis Dei et Domini Nostri Iesu Christi</em> vào năm 1730. Cuối cùng, Tòa Thánh đã chính thức cho phép mừng lễ Thánh Tâm vào năm 1765.
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="hoyos" title="Sự Bùng Nổ Tại Tây Ban Nha: Bernardo de Hoyos" level={3} />
            </div>
            <P>
              Chân phước Bernardo Francisco de Hoyos (1711-1735), mặc dù qua đời vì bệnh thương hàn chỉ vài tuần sau khi thụ phong linh mục ở tuổi 24, đã kịp để lại một di sản khổng lồ, biến Tây Ban Nha thành một trong những trung tâm lớn nhất của phong trào sùng kính Thánh Tâm.
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="giai-the" title="Thánh Tâm Đứng Vững Trong Kỷ Nguyên Giải Thể (1773-1814)" level={3} />
            </div>
            <P>
              Đức Giáo hoàng Clement XIV ban hành sắc lệnh giải thể toàn bộ Dòng Tên trên toàn thế giới vào năm 1773. Nghịch lý thay, chính trong những thập kỷ Dòng Tên bị tước đoạt thân phận pháp lý, Lòng sùng kính Thánh Tâm lại chứng tỏ sức sống mãnh liệt.<Sup n={3} />
            </P>
            <P>
              Đặc biệt, tại Đế quốc Nga, nơi sắc lệnh giải thể không được ban hành nhờ sự can thiệp của Nữ hoàng Catherine Đại đế, vào năm 1785, Đại Hội II của các tu sĩ Dòng Tên tại Polotsk đã ban hành Sắc lệnh 8, yêu cầu mọi thành viên phải tĩnh tâm ba ngày trước lễ Thánh Tâm.
            </P>
          </section>

          <ChapterDivider />

          {/* ===== CHƯƠNG V ===== */}
          <section id="chuong-5" className="mb-12">
            <ChapterHeading id="chuong-5-heading" title="Chương V: Munus Suavissimum - Sự Thể Chế Hóa Tối Cao Qua Các Tổng Tu Nghị" />
            <P dropCap>
              Sau khi Đức Thánh Cha Piô VII ban hành trọng sắc <em>Sollicitudo omnium ecclesiarum</em> tái lập Dòng Tên trên toàn cầu vào năm 1814, Lòng sùng kính Thánh Tâm chính thức bước vào kỷ nguyên thể chế hóa ở cấp độ cao nhất thông qua các Tổng Tu Nghị (General Congregations - GC).
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="the-che-hoa" title="Tiến Trình Thể Chế Hóa Từ Thế Kỷ 19 Đến Giữa Thế Kỷ 20" level={3} />
            </div>
            <div className="my-8">
              <DataTable headers={tableChapter5Headers} rows={tableChapter5Rows} />
            </div>
            <P>
              Cụm từ <em>Munus Suavissimum</em> (&quot;gánh nặng êm ái&quot; hoặc &quot;sứ mạng ngọt ngào&quot;) xuất hiện trong Sắc lệnh 46 của Tổng Tu Nghị 23 mang một ý nghĩa thần học hệ trọng. Nó không coi việc truyền bá Thánh Tâm là một lòng đạo đức tùy chọn cá nhân, mà là một sứ mạng cốt tủy được chính Chúa Kitô trực tiếp ủy thác.
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="vatican-ii" title="Bước Ngoặt Canh Tân: Vatican II Và Tổng Tu Nghị 31 (1965-1966)" level={3} />
            </div>
            <P>
              Sắc lệnh 15: <em>Lòng Sùng Kính Thánh Tâm Chúa Giêsu</em> mang tính chất biện chứng: một mặt, tái khẳng định nền tảng giáo lý; mặt khác, can đảm yêu cầu cải tổ các thực hành lỗi thời.<Sup n={2} />
            </P>
            <BlockQuote>
              Sắc lệnh yêu cầu các nhà thần học phải nghiên cứu để tìm ra các phương pháp trình bày mới, &quot;loại bỏ những thêm thắt không cần thiết&quot; (unnecessary accretions) trong khi bảo tồn bản chất cốt lõi, nhằm làm cho Lòng sùng kính &quot;dễ hiểu hơn đối với con người thời đại&quot;.
            </BlockQuote>
            <P>
              Vào ngày 9 tháng 6 năm 1972, Cha Tổng Quyền Pedro Arrupe đã long trọng đọc lời tái dâng hiến toàn Dòng cho Thánh Tâm Chúa Giêsu. Cam kết này tiếp tục được duy trì: Cha Tổng Quyền đương nhiệm Arturo Sosa đã tiến hành tái dâng hiến Dòng vào năm 2022 và tiếp tục tại chính Paray-le-Monial vào tháng 9 năm 2024.<Sup n={5} />
            </P>
          </section>

          <ChapterDivider />

          {/* ===== CHƯƠNG VI ===== */}
          <section id="chuong-6" className="mb-12">
            <ChapterHeading id="chuong-6-heading" title="Chương VI: Sự Chuyển Dịch Thần Học - Từ Karl Rahner Đến &quot;Đền Tạ&quot; Bằng Hành Động" />
            <P dropCap>
              Sự thúc giục canh tân từ Tổng Tu Nghị 31 đã khởi mào cho một sự bùng nổ trong nghiên cứu thần học sâu sắc về Thánh Tâm. Trọng tâm của sự chuyển dịch này là việc rời xa những cảm xúc đạo đức chủ nghĩa để tiếp cận Thánh Tâm từ góc độ thần học nền tảng và thần học giải phóng.
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="karl-rahner" title="Kỷ Nguyên Thần Học Của Karl Rahner" level={3} />
            </div>
            <P>
              Linh mục Karl Rahner, S.J. (1904-1984), một trong những bộ óc thần học xuất chúng nhất của Giáo hội Công giáo thế kỷ 20, đã đưa ra một tuyên bố mang tính hệ hình:
            </P>
            <BlockQuote attribution="Karl Rahner, S.J.">
              Thánh Tâm Chúa Giêsu không chỉ là một sự sùng kính khác, nó là linh đạo định nghĩa Giáo hội.
            </BlockQuote>
            <P>
              Rahner sử dụng triết học hiện sinh để định nghĩa &quot;trái tim&quot; như một Urwort (từ nguyên thủy) — tâm điểm sâu thẳm nhất, gốc rễ thống nhất của bản thể con người, nơi mọi năng lực hội tụ lại thành một thực thể duy nhất trước nhan Thiên Chúa.<Sup n={1} />
            </P>
            <P>
              Bên cạnh đó, Rahner áp dụng học thuyết về Real-symbol (biểu tượng thực) vào Thánh Tâm. Khác với các biểu tượng thông thường, một Real-symbol chứa đựng và làm cho chính thực tại mà nó biểu trưng hiện diện thực sự. Do đó, Thánh Tâm cung cấp một lời cam kết chung cuộc rằng: lời cuối cùng của Thiên Chúa không phải là cơn thịnh nộ, mà là tình yêu cứu độ.<Sup n={3} />
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="den-ta" title="Tái Định Nghĩa Khái Niệm &quot;Đền Tạ&quot; (Reparation)" level={3} />
            </div>
            <P>
              Đền tạ không còn bị giới hạn trong phạm vi nhà nguyện với các hình thức khổ chế nội tâm, mà được mở rộng thành một thực hành sửa chữa và phục hồi cấu trúc (reparative practice) đối với một thế giới đang chịu nhiều thương tích. Sắc lệnh 1 của GC 36 mang tên &quot;Bạn đường trong sứ mạng Hòa giải và Công lý&quot; xác định rằng sự hiệp thông với Thánh Tâm Chúa Kitô đòi hỏi Dòng Tên phải trở thành những tác nhân hòa giải trên ba chiều kích: hòa giải với Thiên Chúa, với tha nhân và với thụ tạo.
            </P>
          </section>

          <ChapterDivider />

          {/* ===== CHƯƠNG VII ===== */}
          <section id="chuong-7" className="mb-12">
            <ChapterHeading id="chuong-7-heading" title="Chương VII: Tông Đồ Cầu Nguyện Và Mạng Lưới Cầu Nguyện Toàn Cầu Của Đức Giáo Hoàng (PWPN)" />
            <P dropCap>
              Biểu hiện mang tính cơ cấu và có sức ảnh hưởng sâu rộng nhất của Lòng sùng kính Thánh Tâm dưới sự bảo trợ của Dòng Tên chính là sự hình thành của phong trào Tông Đồ Cầu Nguyện (Apostleship of Prayer), nay đã được tái cấu trúc thành Mạng lưới Cầu nguyện Toàn cầu của Đức Giáo Hoàng (Pope&apos;s Worldwide Prayer Network - PWPN).
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="khoi-nguon" title="Khởi Nguồn Lịch Sử Và Sự Gắn Kết Với Thánh Tâm" level={3} />
            </div>
            <P>
              Tông Đồ Cầu Nguyện ra đời vào ngày 3 tháng 12 năm 1844 tại một học viện đào tạo Dòng Tên ở Vals-près-le-Puy, miền nam nước Pháp. Cha linh hướng François-Xavier Gautrelet, S.J., đã đưa ra lời khuyên mang tính khai sáng:
            </P>
            <BlockQuote attribution="François-Xavier Gautrelet, S.J.">
              Đừng đợi cho đến khi làm tông đồ. Hãy là một tông đồ của lời cầu nguyện ngay lúc này. Hãy dâng toàn bộ ngày sống của anh em cho sứ mạng của Giáo hội.
            </BlockQuote>

            <div className="mt-8 mb-6">
              <ChapterHeading id="tai-cau-truc" title="Tiến Trình Tái Cấu Trúc Và Trở Thành Công Trình Giáo Hoàng" level={3} />
            </div>
            <P>
              Vào ngày 27 tháng 3 năm 2018, Đức Thánh Cha Phanxicô đã thiết lập mạng lưới này thành một Công trình Giáo hoàng (Pontifical Work). Với mạng lưới trải rộng trên 90 quốc gia và hơn hàng chục triệu thành viên, PWPN đã cách mạng hóa phương thức truyền thông Công giáo thông qua các dự án như ứng dụng &quot;Click To Pray&quot; và &quot;The Pope Video&quot;.
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="duong-loi-con-tim" title="Đường Lối Con Tim (The Way of the Heart)" level={3} />
            </div>
            <P>
              Được xây dựng dưới ánh sáng của Linh Thao Thánh Inhã, đây là một hành trình 9 bước giúp người thực hành tái cấu trúc trái tim mình theo Trái Tim Chúa Kitô:
            </P>
            <div className="my-8">
              <DataTable headers={tableChapter7Headers} rows={tableChapter7Rows} />
            </div>
          </section>

          <ChapterDivider />

          {/* ===== CHƯƠNG VIII ===== */}
          <section id="chuong-8" className="mb-12">
            <ChapterHeading id="chuong-8-heading" title="Chương VIII: Huấn Quyền Hiện Đại (Dilexit Nos) Và Sứ Vụ Tại Việt Nam" />

            <div className="mt-8 mb-6">
              <ChapterHeading id="dilexit-nos" title="Thông Điệp Dilexit Nos (2024): Bản Cáo Trạng Cho Sự Vô Tâm" level={3} />
            </div>
            <P dropCap>
              Ngày 24 tháng 10 năm 2024, nhân kỷ niệm 350 năm các cuộc hiện ra tại Paray-le-Monial, Đức Thánh Cha Phanxicô – vị Giáo hoàng đầu tiên xuất thân từ Dòng Tên – đã công bố thông điệp thứ tư mang tên <em>Dilexit Nos</em> (&quot;Người đã yêu thương chúng ta&quot;).<Sup n={5} />
            </P>
            <P>
              Thông điệp đưa ra một chẩn đoán sắc bén: nhân loại đang sống trong một &quot;thời đại của sự hời hợt&quot;, bị nghiền nát bởi các cỗ máy tiêu thụ vô tận và tư duy kỹ trị. Một thế giới dung túng cho các cuộc chiến tranh tàn khốc là một thế giới đang &quot;đánh mất trái tim&quot; (heartless).<Sup n={6} />
            </P>
            <P>
              Điều đặc biệt là ngài đặt <em>Dilexit Nos</em> vào một thể thống nhất với các thông điệp xã hội <em>Laudato Si&apos;</em> (2015) và <em>Fratelli Tutti</em> (2020). Việc khám phá tình yêu thần linh trong Thánh Tâm không phải là sự rút lui khỏi thế giới, mà chính là xung lực nội tại để thực hiện các &quot;phép lạ xã hội&quot;.<Sup n={6} />
            </P>

            <div className="mt-8 mb-6">
              <ChapterHeading id="viet-nam" title="Sự Gieo Mầm Và Sứ Vụ Thánh Tâm Của Dòng Tên Tại Việt Nam" level={3} />
            </div>
            <P>
              Tại Việt Nam, Lòng sùng kính Thánh Tâm theo truyền thống Dòng Tên đã được gieo mầm từ rất sớm. Ngay từ thế kỷ 16 và 17, các nhà truyền giáo tiên phong của Dòng Tên đã đặt chân đến Đàng Trong (1615) và Đàng Ngoài (1627).
            </P>
            <P>
              Ngày nay, Tỉnh Dòng Phanxicô Xaviê (Dòng Tên Việt Nam) coi Lòng sùng kính Thánh Tâm là một trong những cột trụ mục vụ, tiêu biểu là việc đặt tên &quot;Nhà Tập Thánh Tâm&quot; (Sacred Heart Novitiate) tại Thủ Đức.
            </P>
            <P>
              Đặc biệt, Mạng lưới Cầu nguyện Toàn cầu của Đức Giáo Hoàng (PWPN) tại Việt Nam đang phát triển vô cùng mạnh mẽ, hướng dẫn giáo dân thực hành linh đạo Thánh Tâm thông qua các tài liệu suy niệm hàng ngày như &quot;Manna&quot; và &quot;Cùng Chúa Giêsu Buổi Sáng&quot;. Hướng tới Năm Thánh 2025, PWPN Việt Nam đã phát hành cuốn sách &quot;Cửa Luôn Rộng Mở&quot;.<Sup n={8} />
            </P>
          </section>

          <ChapterDivider />

          {/* ===== KẾT LUẬN ===== */}
          <section id="ket-luan" className="mb-12">
            <ChapterHeading id="ket-luan-heading" title="Kết Luận" />
            <P dropCap>
              Nghiên cứu toàn diện về Lòng sùng kính Thánh Tâm Chúa Giêsu trong truyền thống Dòng Tên bộc lộ một sự tiến hóa hữu cơ, đáng kinh ngạc: từ những dòng nước hằng sống trong thần học Giáo phụ, qua cấu trúc phân định nội tâm sâu sắc của Linh Thao Thánh Inhã, sự dũng cảm thần học của Thánh Claude La Colombière tại Paray-le-Monial, sự hệ thống hóa của Gallifet, cho đến kỷ nguyên thể chế hóa <em>munus suavissimum</em> bởi các Tổng Tu Nghị.
            </P>
            <P>
              Dưới lăng kính của Dòng Tên, đặc biệt qua các kiến giải triết học của Karl Rahner và sự tái định hướng xã hội của Pedro Arrupe, Thánh Tâm chưa bao giờ là một phần phụ trương mang tính ủy mị. Nó là &quot;linh đạo định nghĩa Giáo hội&quot;, một Real-symbol mang lại sự hiện diện lịch sử của tình yêu thần linh trong một thế giới đầy vết thương.
            </P>
            <P>
              Giữa một thời đại được chẩn đoán là đang &quot;đánh mất trái tim&quot;, bị cuốn vào sự hời hợt và thờ ơ toàn cầu, di sản Thánh Tâm của Dòng Tên tiếp tục là một lời giải đáp mang tính ngôn sứ, mời gọi người môn đệ tái cấu trúc trái tim mình để mang lòng trắc ẩn thần linh vào trung tâm của những rạn nứt nhân loại.
            </P>
          </section>

          <ChapterDivider />

          {/* ===== NGUỒN TRÍCH DẪN ===== */}
          <section id="nguon-trich-dan">
            <References references={references} />
          </section>

          {/* Footer */}
          <footer className="mt-24 pt-16 pb-20 border-t border-stone-300 flex flex-col items-center justify-center text-center">
            <div className="flex items-center gap-4 mb-10">
              <span className="block w-20 md:w-32 h-[1px] bg-gold/50" />
              <span className="text-gold text-xl tracking-[0.3em] font-display">✝ IHS ✝</span>
              <span className="block w-20 md:w-32 h-[1px] bg-gold/50" />
            </div>

            <div className="max-w-2xl px-4 flex flex-col items-center">
              <div className="text-navy font-bold text-xs md:text-sm uppercase tracking-[0.2em] mb-4">
                &copy; 2026
              </div>
              <h3 className="text-stone-800 font-display text-2xl md:text-3xl leading-snug mb-3">
                Lòng Sùng Kính Thánh Tâm Chúa Giêsu
              </h3>
              <div className="text-stone-600 font-serif text-lg md:text-xl italic">
                Trong Truyền Thống Và Linh Đạo Dòng Tên
              </div>
            </div>
          </footer>
        </article>
      </div>
    </main>
  );
}
