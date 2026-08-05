import { ScrollReveal } from '@/components/ScrollReveal';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Calendar, CheckCircle2 } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">工作经历</h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full" />
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              实习期间积累了丰富的项目经验，提升了技术能力和团队协作能力
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {/* 公司图标 */}
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg flex-shrink-0">
                  <Building2 className="w-8 h-8 text-white" />
                </div>

                {/* 工作内容 */}
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">掌上先机</h3>
                      <p className="text-lg text-blue-600">运维工程师</p>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <Badge variant="secondary" className="bg-slate-100 text-gray-700">
                        2024年11月 - 2024年12月
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {[
                      '负责旺店通ERP企业版的实施工作，深入学习软件功能，严格按照规范流程进行操作',
                      '积极参与项目测试阶段，向用户详细介绍系统功能和操作方法，提高用户对系统的熟悉度和使用效率',
                      '及时响应用户问题，提供技术支持，确保用户顺利使用系统',
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                        <p className="text-gray-600 leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  );
}
