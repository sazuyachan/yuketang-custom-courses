const template_html = `
<div data-v-6aa4f5e9="" class="studentCol el-col el-col-24 el-col-xs-8 el-col-sm-8 el-col-md-8 el-col-lg-8 el-col-xl-6"
    style="padding-left: 8px; padding-right: 8px;">
    <div data-v-6aa4f5e9="" class="lesson-cardS">
        <div class="el-card box-card is-hover-shadow"
            style="background: linear-gradient(94.27deg, rgb(156, 0, 78) 7.07%, rgb(152, 0, 38) 93.08%); --darkreader-inline-bgimage: linear-gradient(94.27deg, var(--darkreader-background-7c7efb, #040680) 7.07%, var(--darkreader-background-b194fe, #4e0000) 93.08%); --darkreader-inline-bgcolor: initial;"
            data-darkreader-inline-bgimage="" data-darkreader-inline-bgcolor="">
            <div class="el-card__body">
                <div class="left">
                    <div class="top">
                        <h1>
                            课程名称
                        </h1> <span class="hidden"></span> <span class="hidden2"></span>
                    </div>
                    <div class="bottom"><span class="avatarContainer">
                            <div data-v-6dac0359="" class="avatar__component">
                                <div data-v-6dac0359="" class="avatarStyle" style="width: 20px; height: 20px;"><img
                                        data-v-6dac0359=""
                                        src=""
                                        alt="头像" style="object-fit: cover;"></div>
                            </div> <span class="teacherName">
                                教师名称
                            </span>
                        </span> <span><i class="iconfont icon-jiaoxuebanji"></i> <span class="className">
                                班级名称
                            </span></span></div>
                </div>
                <div class="right">
                    <div class="el-dropdown"><span class="el-dropdown-link el-dropdown-selfdefine" aria-haspopup="list"
                            aria-controls="dropdown-menu-8880" role="button" tabindex="0"
                            style="--hover-color: #000000;"><svg aria-hidden="true" class="icon">
                                <use xlink:href="#icon-gengduo"></use>
                            </svg></span>
                        <ul class="el-dropdown-menu el-popper card-dropdown-menu" id="dropdown-menu-8880"
                            style="display: none;">
                            <li tabindex="-1" class="el-dropdown-menu__item">置顶</li>
                            <li tabindex="-1" class="el-dropdown-menu__item">归档</li>
                            <li tabindex="-1" class="el-dropdown-menu__item">退出</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
`;


let courses = [];


let box = document.getElementsByClassName('el-row')[0];
box.innerHTML = '';

for (let course of courses) {
    curr_course = document.createElement('template');
    curr_course.innerHTML = template_html;

    let item = curr_course.content;
    item.querySelector('div.top h1').innerHTML = course.courseName;
    item.querySelector('span.teacherName').innerHTML = course.teacherName;
    item.querySelector('span.className').innerHTML = course.className;

    box.appendChild(item.cloneNode(true));
}
