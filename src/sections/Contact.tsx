import { ScrollReveal } from '@/components/ScrollReveal';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Github, Send, Copy, Check } from 'lucide-react';
import { useState } from 'react';

const contactInfo = [
  {
    icon: Mail,
    label: '邮箱',
    value: '2449804264@qq.com',
    href: 'mailto:2449804264@qq.com',
    color: 'bg-red-50 text-red-600 hover:bg-red-100',
  },
  {
    icon: Phone,
    label: '电话',
    value: '18136300923',
    href: 'tel:18136300923',
    color: 'bg-green-50 text-green-600 hover:bg-green-100',
  },
  {
    icon: MapPin,
    label: '地址',
    value: '江苏省宿迁市宿城区',
    href: '#',
    color: 'bg-blue-50 text-blue-600 hover:bg-blue-100',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com',
    href: 'https://github.com',
    color: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
  },
];

export function Contact() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (value: string, label: string) => {
    navigator.clipboard.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">联系方式</h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full" />
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              期待与您的交流与合作，欢迎随时联系我
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((item, index) => (
            <ScrollReveal key={item.label} delay={0.1 + index * 0.1}>
              <Card className="group border-0 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full">
                <CardContent className="p-6 text-center">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors duration-300 ${item.color}`}
                  >
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.label}</h3>
                  <p className="text-gray-600 text-sm mb-4">{item.value}</p>
                  <div className="flex gap-2 justify-center">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs"
                      onClick={() => window.open(item.href, '_blank')}
                    >
                      <Send className="w-3 h-3 mr-1" />
                      访问
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="px-2"
                      onClick={() => handleCopy(item.value, item.label)}
                    >
                      {copied === item.label ? (
                        <Check className="w-3 h-3 text-green-500" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        {/* 底部CTA */}
        <ScrollReveal delay={0.5}>
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 sm:p-12 text-white">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">期待与您合作</h3>
              <p className="text-blue-100 mb-6 max-w-xl mx-auto">
                如果您对我的经历感兴趣，或有任何合作机会，欢迎随时与我联系
              </p>
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 transition-colors"
                onClick={() => window.location.href = 'mailto:2449804264@qq.com'}
              >
                <Mail className="w-5 h-5 mr-2" />
                发送邮件
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
