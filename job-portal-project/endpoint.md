# Endpoint

## Auth

1. Register

POST /api/auth/register

Body:

```json
{
    "name": "string",
    "email": "string",
    "password": "password",
    "role": "CANDIDATE" | "EMPLOYER"
}
```

2. Login

POST /api/auth/login

Body:

```json
{
  "email": "string",
  "password": "string"
}
```

## Uloads

1. Upload Logo

POST /api/upload/logo

Body:

```
file: Binary file
replacePath: string
```

2. Upload CV

POST /api/upload/av

Body:

```
file: Binary file
replacePath: string
```

## Company

1. Create Company

POST /api/employers/company

2. Update Company

PATCH /api/employers/company/:id

3. Delete Company

DELETE /api/employers/company/:id

## Company Document

1. Get list document

GET /api/employers/company/documents

2. Create document

POST /api/employers/company/documents

3. Update document

PATCH /api/employers/company/documents/:id

4. Delete document

DELETE /api/employers/company/documents/:id

## Profile

(Những nhân viên quản lý trong khu vực dành cho nhà tuyển dùng)

1. Get list profiles

GET /api/emloyers/company/profiles

2. Create profile

POST /api/employers/company/profiles

3. Delete profile

DELETE /api/employers/company/profiles/:id

2. Assign profile (user exsiting)

PATCH /api/employers/company/profiles

## Address

1. Get list address

GET /api/employers/company/address

2. Create address

POST /api/employers/company/address

3. Update address

PATCH /api/employers/company/address/:id

4. Update Headquarter

PATCH /api/employers/company/address/:id/headquarter

5. Delete Address

DELETE /api/employers/company/address/:id

## Jobs

1. Get list jobs

GET /api/employers/jobs

2. Get detail Job

GET /api/employers/jobs/:id

3. Create job

POST /api/employers/jobs

4. Update Job

PATCH /api/employers/jobs/:id

5. Delete Job

DELETE /api/employers/jobs/:id

## Job Apply

1. Lấy danh sách apply

GET /api/employers/apply

2. Lấy chi tiết apply

GET /api/employers/apply/:id

3. Cập nhật status apply

PATCH /api/employers/apply/:id/status

## Candidate

1. Lấy danh sách candidate

GET /api/employers/candidate

2. Lấy chi tiết candidate

GET /api/employers/candidate/:id

## Candidate saved

1. Lấy danh sách candidate đã lưu

GET /api/employers/candidate/saved

2. Lưu candidate

POST /api/employers/candidate/:candidateId/saved

3. Xóa candidate đã lưu

DELETE /api/employers/candidate/:candidateId/saved

## Public

### Industry

GET /api/industry

Query:

- limit: number
- page: number
- q: string
- sort: string
- order: "desc" | "asc"

### Job

1. Lấy danh sách jobs

GET /api/jobs

Query:

- limit: number
- page: number
- q: string
- sort: salary | related | fieldname
- order: desc | asc
- industryId: id1,id2,...
- skillId: id1,id2,...
- expId: id1,id2...
- workId: id1,id2,...
- salaryId: id1,id2,...
- provinceId: number

2. Lấy chi tiết Job

GET /api/jobs/:id

3. Lấy danh sách job liên quan

GET /api/jobs/:id/related

## Candidate

1. Lấy thông tin profile

GET /api/candidate/profile

2. Cập nhật profile

PATCH /api/candidate/profile

3. Lấy danh sách kinh nghiệm

GET /api/candidate/profile/exps

4. Thêm kinh nghiệm

POST /api/candidate/profile/exps

5. Lấy danh sách học vấn

GET /api/candidate/profile/education

6. Thêm học vấn

POST /api/candidate/profile/education

7. Lấy danh sách kỹ năng

GET /api/candidate/profile/skills

8. Thêm kỹ năng mới

POST /api/candidate/profile/skills

10. Lấy danh sách apply

GET /api/candidate/apply

11. Xem chi tiết apply

GET /api/candidate/apply/:id

12. Apply 1 job

POST /api/candidate/apply/:jobId

13. Cancel Apply

DELETE /api/candidate/apply/:id

14. Lấy danh sách job đã lưu

GET /api/candidate/jobs/saved

15. Lưu job

POST /api/candidate/jobs/:jobId/saved

16. Xóa job đã lưu

DELETE /api/candidate/jobs/:jobId/saved
