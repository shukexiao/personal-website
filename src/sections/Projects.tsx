import { ScrollReveal } from '@/components/ScrollReveal';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, CheckCircle2 } from 'lucide-react';

const projects = [
  {
    title: '运动检测开发板',
    role: '前端显示',
    date: '2024年5月 - 2024年6月',
    image: './project-motion.jpg',
    description: [
      '深度参与使用启航开发板设计运动检测系统的全过程',
      '通过精准的传感器数据采集与算法优化，成功实现对复杂运动场景的高精度检测',
      '负责开发配套的微信小程序界面，为用户提供便捷直观的交互体验',
    ],
    tags: ['传感器', '算法优化', '微信小程序'],
  },
  {
    title: '购物网站页面',
    role: '独立开发',
    date: '2024年6月 - 2024年8月',
    image: './project-shop.jpg',
    description: [
      '负责购物网站首页页面的开发工作',
      '从需求分析、架构设计到代码实现，精心打造具有美感的主页界面',
      '运用先进的开发技术和架构模式，极大提升用户购物体验',
    ],
    tags: ['前端开发', 'UI设计', '响应式布局'],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">项目经历</h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full" />
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              通过实际项目锻炼技术能力，积累开发经验
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={0.1 + index * 0.15}>
              <Card className="group border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden h-full">
                {/* 项目图片 */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                    <div className="flex items-center gap-4 text-white/80 text-sm">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {project.role}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {project.date}
                      </span>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  {/* 项目描述 */}
                  <div className="space-y-2 mb-4">
                    {project.description.map((item, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <p className="text-gray-600 text-sm leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>

                  {/* 技术标签 */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        className="bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
