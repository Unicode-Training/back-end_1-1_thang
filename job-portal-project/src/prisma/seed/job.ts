import { prisma } from "../../libs/prisma";

const main = async () => {

    await prisma.$transaction([
        prisma.$executeRaw`SET FOREIGN_KEY_CHECKS = 0;`,
        prisma.$executeRaw`TRUNCATE TABLE jobs;`,
        prisma.$executeRaw`SET FOREIGN_KEY_CHECKS = 1;`,
    ]);

    const [company, level, exp, salary, work] = await Promise.all([
        prisma.company.findMany(),
        prisma.level.findMany(),
        prisma.exp.findMany(),
        prisma.salary.findMany(),
        prisma.work.findMany()
    ]);

    const companyIds = company.map(val => val.id);
    const levelIds = level.map(val => val.id);
    const expIds = exp.map(val => val.id);
    const salaryIds = salary.map(val => val.id);
    const workIds = work.map(val => val.id);

    await prisma.job.createMany({
        data: [
            {
                name: `Sales Admin/ Nhân Viên Hành Chính Kinh Doanh - Quận Hoàng Mai (Hà Nội) - Đi Làm Ngay`,
                description: `Tiếp nhận yêu cầu báo giá; tính giá theo hướng dẫn, soạn và gửi báo giá.
Theo dõi trạng thái báo giá, nhận và xác nhận đơn hàng của khách hàng.
Điều phối giao hàng: thông báo giao hàng, biên bản giao nhận, chứng từ đi kèm.
Chuyển đề nghị xuất hóa đơn, theo dõi hồ sơ thanh toán của khách hàng.
Cập nhật dữ liệu khách hàng; báo cáo tuần về báo giá, đơn hàng, giao hàng.`,
                requirement: `Tốt nghiệp Cao Đẳng trở lên các ngành: Kinh tế, Quản trị kinh doanh, Thương mại, Logistics.
                Từ 01 năm ở vị trí Sales Admin, điều phối đơn hàng hoặc chứng từ giao nhận; ưu tiên ngành hóa chất, thiết bị.
                Sử dụng tốt Word, Excel (VLOOKUP/XLOOKUP);
                Tiếng Anh đọc tài liệu sản phẩm.
                Cẩn thận với số liệu;
                Có giấy phép lái xe máy.`,
                companyId: companyIds[Math.floor(Math.random() * companyIds.length)] as unknown as number,
                levelId: levelIds[Math.floor(Math.random() * levelIds.length)] as unknown as number,
                expId: expIds[Math.floor(Math.random() * expIds.length)] as unknown as number,
                salaryId: salaryIds[Math.floor(Math.random() * salaryIds.length)] as unknown as number,
                workId: workIds[Math.floor(Math.random() * workIds.length)] as unknown as number,

            },

            {
                name: `Phó Phòng Sales Admin (Tiếng Trung Tốt/Thu Nhập Lên Tới 30 Triệu)`,
                description: `1. Quản lý & điều phối đội ngũ Sales Admin

Hỗ trợ Trưởng phòng trong việc xây dựng kế hoạch, định hướng và chiến lược quản lý Sales Admin.
Giám sát, kiểm soát chất lượng công việc của toàn bộ nhóm, đảm bảo tuân thủ quy trình và chính sách công ty.
Đào tạo, phát triển năng lực nhân sự, xây dựng đội ngũ.
2. Quản lý vận hành hợp đồng & khách hàng

Rà soát, kiểm tra và phê duyệt hồ sơ, hợp đồng, chứng từ quan trọng.
Giám sát tiến độ triển khai, nghiệm thu và thanh lý hợp đồng ở cấp phòng.
Đảm bảo quy trình xuất hóa đơn, thanh toán và chứng từ được xử lý chính xác, đúng hạn.
3. Phân tích & quản trị dữ liệu kinh doanh

Thống kê, phân tích dữ liệu kinh doanh, lập báo cáo quản trị cho Ban lãnh đạo.
Quản lý KPI, hoa hồng kinh doanh và đánh giá hiệu quả hoạt động của nhóm.
Đề xuất cải tiến hệ thống quản trị, kiểm soát rủi ro trong vận hành.
4. Báo cáo & phối hợp chiến lược

Soạn thảo báo cáo, quy chế, biên bản bằng tiếng Trung
Báo cáo trực tiếp cho Trưởng phòng và phối hợp với Ban lãnh đạo người Trung Quốc.
Là cầu nối giữa Trưởng phòng và các nhóm nhân viên, đảm bảo thông tin và chỉ đạo được truyền đạt chính xác.
Phối hợp liên phòng ban để thúc đẩy triển khai các dự án.`,
                requirement: `Tốt nghiệp đại học trở lên
Thành thạo tiếng Trung tương đương HSK5 trở lên, soạn thảo văn bản, báo cáo, quy chế, biên bản cuộc họp; giao tiếp thương mại, trao đổi công việc và báo cáo với ban lãnh đạo người Trung Quốc.
Có 3–5 năm kinh nghiệm trong lĩnh vực vận hành kinh doanh (Sales Operations), hỗ trợ kinh doanh (Sales Support), vận hành thương mại (Business Operations) hoặc các vị trí quản lý liên quan.
Thành thạo bộ Microsoft Office, đặc biệt là Excel trong xử lý và phân tích dữ liệu.
Có kinh nghiệm sử dụng các hệ thống quản trị doanh nghiệp như ERP, CRM, OA, ...`,
                companyId: companyIds[Math.floor(Math.random() * companyIds.length)] as unknown as number,
                levelId: levelIds[Math.floor(Math.random() * levelIds.length)] as unknown as number,
                expId: expIds[Math.floor(Math.random() * expIds.length)] as unknown as number,
                salaryId: salaryIds[Math.floor(Math.random() * salaryIds.length)] as unknown as number,
                workId: workIds[Math.floor(Math.random() * workIds.length)] as unknown as number,

            },

            {
                name: `Kỹ Sư Lập Trình Nhúng Và Thiết Kế Mạch Điện Tử`,
                description: `Thiết kế sơ đồ nguyên lý, PCB và phát triển các mạch điện tử.
Lập trình vi điều khiển STM32, ESP32 và các dòng MCU khác.
Phát triển firmware cho mạch BMS, mạch điều khiển và thiết bị điện tử.
Giao tiếp UART, I2C, SPI, CAN, RS485, Bluetooth.
Kiểm tra, phân tích lỗi và tối ưu phần cứng, phần mềm.
Phối hợp với bộ phận sản xuất SMT để hoàn thiện sản phẩm.`,
                requirement: `Tốt nghiệp chuyên ngành Điện tử, Tự động hóa, Cơ điện tử hoặc lĩnh vực liên quan.
Có kiến thức về thiết kế mạch điện tử và lập trình C/C++.
Biết sử dụng Altium Designer, KiCad hoặc phần mềm thiết kế PCB tương đương.
Có khả năng đọc datasheet, phân tích sơ đồ và sử dụng thiết bị đo điện tử.
Ưu tiên ứng viên có kinh nghiệm về BMS, pin Lithium, MOSFET công suất và giao tiếp không dây.
Có tinh thần trách nhiệm, chủ động học hỏi và khả năng làm việc độc lập.`,
                companyId: companyIds[Math.floor(Math.random() * companyIds.length)] as unknown as number,
                levelId: levelIds[Math.floor(Math.random() * levelIds.length)] as unknown as number,
                expId: expIds[Math.floor(Math.random() * expIds.length)] as unknown as number,
                salaryId: salaryIds[Math.floor(Math.random() * salaryIds.length)] as unknown as number,
                workId: workIds[Math.floor(Math.random() * workIds.length)] as unknown as number,

            },

            {
                name: `Lập Trình Viên Fullstack Onsite Dự Án Chính Phủ - Đi Làm Ngay - Thu Nhập Từ 20 -34 Triệu / Tháng`,
                description: `- Tham gia vào các công đoạn: kiến trúc hệ thống, thiết kế chức năng, lập trình, unit test, viết tài liệu chức năng, tối ưu performance...
- Lập trình hệ thống các ứng dụng trên nền Java Core, Java Spring Boot và các hệ thống Middleware trên nền tảng Java
- Viết code và Unit test theo mô hình phát triển DevOps CI/CD
- Tối ưu performance các xử lý giải thuật
- Tham gia tìm hiểu các công nghệ, kỹ thuật mới.`,
                requirement: `Yêu cầu:

- Tốt nghiệp Đại học hệ chính quy một trong các chuyên ngành: CNTT, Toán Tin, Điện tử viễn thông,...

- Có kinh nghiệm lập trình Java Springboot tối thiểu 4 năm; Thành thạo Spring Boot, Spring Data JPA, JDBC, Mybatis (bắt buộc phải từng làm JDBC hoặc Mybatis).

- Có kinh nghiệm làm việc và hiểu biết với API (Restful, SOAP), SCM (Git, SVN), IDE (Eclipse, IntelliJ, NetBeans);

- Có kiến thức và kinh nghiệm lập trình Database Oracle/SQL; thành thạo Oracle (viết PL/SQL, đọc execution plan, tối ưu index và truy vấn)

- Có kinh nghiệm phát triển ReactJS ở mức cơ bản để phát triển giao diện

- Có kinh nghiệm lập trình về WebForm, MVC;

- Nhiệt tình, ham học hỏi, mong muốn cầu tiến;

- Có tư duy logic và lập trình;

- Kỹ năng giao tiếp và truyền đạt tốt;

- Kỹ năng làm việc hiệu quả trong nhóm cũng như độc lập.

Ưu Tiên :

- Ứng viên đã có kinh nghiệm Banking, Fintech và Hệ thống nhà nước

- Ứng viên đã có kinh nghiệm làm các luồng phê duyệt, ký số

- Ưu tiên Nhân sự hiểu biết và có kinh nghiệm về kiến trúc FrontEnd - BackEnd;

- Ưu tiên Nhân sự sự hiểu biết và kinh nghiệm lập trình Microservice, Container;

- Ưu tiên Nhân sự có kinh nghiệm về Message Queue hoặc tương tự;

- Ưu tiên Nhân sự Redis hoặc tương tự;`,
                companyId: companyIds[Math.floor(Math.random() * companyIds.length)] as unknown as number,
                levelId: levelIds[Math.floor(Math.random() * levelIds.length)] as unknown as number,
                expId: expIds[Math.floor(Math.random() * expIds.length)] as unknown as number,
                salaryId: salaryIds[Math.floor(Math.random() * salaryIds.length)] as unknown as number,
                workId: workIds[Math.floor(Math.random() * workIds.length)] as unknown as number,

            }
        ]
    })

}

main().catch(error => {
    console.log(error);
}).finally(() => {
    process.exit();
});