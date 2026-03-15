import { Repository } from 'typeorm';
import { Report } from './report.entity';
import { CreateReportDto } from './dtos/create-report-dto';
import { User } from 'src/users/user.entity';
import { GetEstimateReportDto } from './dtos/get-estimate-report-dto';
export declare class ReportsService {
    private repo;
    constructor(repo: Repository<Report>);
    getReports(): Promise<Report[]>;
    create(reportDto: CreateReportDto, user: User): Promise<Report>;
    changeApproval(id: string, approved: boolean): Promise<Report>;
    getEstimation({ model, make, lng, lat, year, mileage, }: GetEstimateReportDto): Promise<any>;
}
