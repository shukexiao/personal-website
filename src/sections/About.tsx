import { ScrollReveal } from '@/components/ScrollReveal';
import { Card, CardContent } from '@/components/ui/card';
import { Code2, Trophy, GraduationCap, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { icon: Code2, label: '年编程经验', value: '3+' },
  { icon: Briefcase, label: '完整项目', value: '2' },
  { icon: GraduationCap, label: '专业排名', value: '前10%' },
  { icon: Trophy, label: '省级技能奖项', value: '1' },
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">关于我</h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 左侧介绍 */}
          <ScrollReveal delay={0.1}>
            <div className="space-y-6">
              <p className="text-lg text-gray-600 leading-relaxed">
                我是一名来自<span className="font-semibold text-gray-900">南通理工学院</span>的计算机科学与技术专业hello，专业排名前10%。热爱编程与技术创新，具备扎实的前端开发基础和良好的算法设计能力。
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                在校期间积极参与项目实践，获得<span className="font-semibold text-blue-600">江苏省传智杯技能大赛二等奖</span>。熟练掌握多种编程语言和开发工具，对Web开发充满热情，追求代码质量与用户体验的完美结合。
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                具备良好的团队协作能力和沟通能力，能够快速学习新技术并应用于实际项目中。期待在技术领域不断成长，为团队创造价值。
              </p>
            </div>
          </ScrollReveal>

          {/* 右侧数据卡片 */}
          <ScrollReveal delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <Card
                  key={stat.label}
                  className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md"
                >
                  <CardContent className="p-6 text-center">
                    <motion.div
                      initial={{ scale: 1 }}
                      whileHover={{ scale: 1.1 }}
                      className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300"
                    >
                      <stat.icon className="w-6 h-6" />
                    </motion.div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
