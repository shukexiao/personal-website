import { ScrollReveal } from '@/components/ScrollReveal';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">教育背景</h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Card className="border-0 shadow-lg overflow-hidden">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                {/* 学校信息 */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">南通理工学院</h3>
                      <p className="text-gray-600">计算机科学与技术 · 本科</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-gray-500 mb-6">
                    <Calendar className="w-4 h-4" />
                    <span>2021年9月 - 2025年6月</span>
                  </div>

                  {/* 主修课程 */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="w-4 h-4 text-blue-600" />
                      <span className="font-semibold text-gray-900">主修课程</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {['数据结构', '算法设计', '操作系统', '计算机网络', 'Web开发技术'].map((course) => (
                        <Badge
                          key={course}
                          variant="secondary"
                          className="bg-slate-100 text-gray-700 hover:bg-slate-200 transition-colors"
                        >
                          {course}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* 荣誉奖项 */}
                  <div className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-yellow-500 mt-0.5" />
                    <div>
                      <span className="font-semibold text-gray-900">荣誉奖项：</span>
                      <span className="text-gray-600">
                        专业排名前10%，获得
                        <span className="text-blue-600 font-medium">江苏省传智杯技能大赛二等奖</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* 时间线装饰 */}
                <div className="hidden md:flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-blue-500" />
                  <div className="w-0.5 h-32 bg-gradient-to-b from-blue-500 to-blue-200 my-2" />
                  <div className="w-4 h-4 rounded-full bg-blue-200" />
                </div>
              </div>
            </CardContent>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  );
}
