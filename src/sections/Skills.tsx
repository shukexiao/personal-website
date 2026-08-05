import { ScrollReveal } from '@/components/ScrollReveal';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code, Database, Languages, Wrench } from 'lucide-react';

const skillCategories = [
  {
    icon: Code,
    title: '前端开发',
    skills: ['VS Code', 'HTML5', 'CSS3', 'JavaScript', 'ES6+', '前端工程化'],
    description: '熟练使用 VS Code，精通 Web 前端开发核心技术',
  },
  {
    icon: Database,
    title: '后端技术',
    skills: ['axios', 'MySQL', '数据库设计', 'Git版本控制'],
    description: '熟练使用 axios 与服务端交互，掌握数据库管理',
  },
  {
    icon: Languages,
    title: '编程语言',
    skills: ['Java', 'C语言', 'Python'],
    description: '熟练掌握多种编程语言，具备良好的算法设计能力',
  },
  {
    icon: Wrench,
    title: '开发工具',
    skills: ['Git', 'VS Code', '调试工具', '接口测试'],
    description: '熟悉版本控制工具和开发调试工具的使用',
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">专业技能</h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full" />
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              扎实的技术基础，持续学习新技术，追求代码质量与开发效率的平衡
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <ScrollReveal key={category.title} delay={0.1 + index * 0.1}>
              <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-md h-full">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                      <category.icon className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <CardTitle className="text-xl font-semibold text-gray-900">
                      {category.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        className="bg-white border border-gray-200 text-gray-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-all duration-200 cursor-default"
                      >
                        {skill}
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
