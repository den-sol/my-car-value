import { CreateReportDto } from './dtos/create-report-dto';
import { ReportsService } from './reports.service';
import { User } from 'src/users/user.entity';
import { ApprovedReportDto } from './dtos/approved-report-dto';
import { GetEstimateReportDto } from './dtos/get-estimate-report-dto';
export declare class ReportsController {
    private reportsService;
    constructor(reportsService: ReportsService);
    getEstimation(query: GetEstimateReportDto): Promise<any>;
    getReports(): Promise<import("./report.entity").Report[]>;
    createReport(body: CreateReportDto, user: User): Promise<import("./report.entity").Report>;
    changeApproval(id: string, body: ApprovedReportDto): Promise<import("./report.entity").Report>;
}
